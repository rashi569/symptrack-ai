import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { useAuth } from "../context/AuthContext";
import { CalendarDays } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

// Dummy in-memory store (mocked backend)
const mockDatabase = {};

const symptomData = {
  "Respiratory": ["Cough", "Shortness of breath", "Sneezing", "Wheezing"],
  "Gastrointestinal": ["Nausea", "Vomiting", "Diarrhea", "Constipation"],
  "Neurological": ["Headache", "Dizziness", "Seizures", "Tingling"],
  "Cardiovascular": ["Chest pain", "Palpitations", "Swelling", "Cold extremities"],
  "General": ["Fever", "Fatigue", "Sweating", "Weight loss"]
};

const LogSymptoms = () => {
  const { currentUser } = useAuth();
  const uid = currentUser?.uid || 'dummy-user';

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState('');
  const [availableSymptoms, setAvailableSymptoms] = useState([]);
  const [addedSymptoms, setAddedSymptoms] = useState([]);
  const [symptomSeverity, setSymptomSeverity] = useState({});
  const [logExists, setLogExists] = useState(false);

  useEffect(() => {
    if (selectedCategory && symptomData[selectedCategory]) {
      setAvailableSymptoms(symptomData[selectedCategory]);
    } else {
      setAvailableSymptoms([]);
    }
  }, [selectedCategory]);

  useEffect(() => {
    const fetchLog = async () => {
      const dateStr = selectedDate.toISOString().split('T')[0];
      const key = `${uid}_${dateStr}`;
      const existing = mockDatabase[key];

      if (existing && existing.symptoms?.length) {
        setAddedSymptoms(existing.symptoms);
        const severities = {};
        existing.symptoms.forEach((s) => (severities[s.name] = s.severity || "Mild"));
        setSymptomSeverity(severities);
        setLogExists(true);
      } else {
        setAddedSymptoms([]);
        setSymptomSeverity({});
        setLogExists(false);
      }
    };

    fetchLog();
  }, [selectedDate, uid]);

  const handleAddSymptom = (symptom) => {
    if (addedSymptoms.some((s) => s.name === symptom)) {
      toast.error("Symptom already added.");
      return;
    }

    setAddedSymptoms([...addedSymptoms, { name: symptom, severity: 'Mild' }]);
    setSymptomSeverity({ ...symptomSeverity, [symptom]: 'Mild' });
  };

  const handleSeverityChange = (symptom, severity) => {
    setSymptomSeverity((prev) => ({
      ...prev,
      [symptom]: severity
    }));

    setAddedSymptoms((prev) =>
      prev.map((s) => (s.name === symptom ? { ...s, severity } : s))
    );
  };

  const handleSaveLog = async () => {
    if (!addedSymptoms.length) {
      toast.error("No symptoms added.");
      return;
    }

    const dateStr = selectedDate.toISOString().split('T')[0];
    const key = `${uid}_${dateStr}`;
    const payload = {
      uid,
      date: dateStr,
      symptoms: addedSymptoms,
    };

    mockDatabase[key] = payload;

    toast.success("Symptoms saved successfully.");
    setLogExists(true); // after save
  };

  return (
    <div className="min-h-screen bg-teal-50 flex items-center justify-center py-10 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-4xl">
        <h2 className="text-2xl font-semibold text-teal-800 mb-2">Log Your Symptoms</h2>

        {/* Only show if existing log */}
        {logExists && (
          <div className="text-sm text-teal-600 mb-4">
            You have already logged symptoms for this date. Editing is allowed.
          </div>
        )}

        {/* Date Picker */}
        <div className="mb-4 flex items-center gap-2">
          <CalendarDays className="text-teal-600" />
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            maxDate={new Date()}
            dateFormat="dd-MM-yyyy"
            className="border border-gray-300 rounded px-3 py-1 w-40"
          />
        </div>

        {/* Category Dropdown */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Select Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="">-- Choose a category --</option>
            {Object.keys(symptomData).map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Symptom Buttons */}
        {availableSymptoms.length > 0 && (
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Symptoms</label>
            <div className="flex flex-wrap gap-2">
              {availableSymptoms.map((symptom) => (
                <button
                  key={symptom}
                  onClick={() => handleAddSymptom(symptom)}
                  className="bg-teal-100 hover:bg-teal-200 text-teal-800 px-3 py-1 rounded-full text-sm shadow-sm"
                >
                  {symptom}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Added Symptoms */}
        <div className="mb-4">
          <h3 className="text-md font-medium text-teal-700 mb-2">Added Symptoms</h3>
          {addedSymptoms.length > 0 ? (
            <div className="space-y-3">
              {addedSymptoms.map((s) => (
                <div
                  key={s.name}
                  className="flex justify-between items-center bg-gray-100 p-2 rounded-lg"
                >
                  <span className="text-teal-700 font-medium">{s.name}</span>
                  <select
                    value={symptomSeverity[s.name]}
                    onChange={(e) => handleSeverityChange(s.name, e.target.value)}
                    className="border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="Mild">Mild</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Severe">Severe</option>
                  </select>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">No symptoms selected yet.</p>
          )}
        </div>

        {/* Save Button */}
        <div className="mt-6 text-right">
          <button
            onClick={handleSaveLog}
            className="bg-teal-600 text-white px-6 py-2 rounded-lg shadow hover:bg-teal-700 transition"
          >
            Save Log
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogSymptoms;
