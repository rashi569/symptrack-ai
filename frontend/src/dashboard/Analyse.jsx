import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { LoaderCircle } from 'lucide-react';
import { format } from 'date-fns';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { BarChart, Bar, XAxis, YAxis, Tooltip, LabelList, ResponsiveContainer } from 'recharts';

const Analyse = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [categoryData, setCategoryData] = useState({});
  const [symptomFreq, setSymptomFreq] = useState([]);
  const [possibleCauses, setPossibleCauses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Simulate API
  const handleAnalyse = () => {
    if (!startDate || !endDate) {
      toast.error('Select both dates');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Fake data
      setCategoryData({
        Respiratory: ['Cough', 'Wheezing'],
        Digestive: ['Nausea', 'Bloating'],
        Neurological: ['Headache'],
      });

      setSymptomFreq([
        { name: 'Cough', count: 5 },
        { name: 'Nausea', count: 3 },
        { name: 'Headache', count: 2 },
        { name: 'Wheezing', count: 1 },
        { name: 'Bloating', count: 1 },
      ]);

      setPossibleCauses([
        { name: 'Allergy', percentage: 60 },
        { name: 'Migraine', percentage: 30 },
        { name: 'Indigestion', percentage: 20 },
      ]);

      setLoading(false);
    }, 2000);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 bg-white rounded-lg shadow-md">
      {/* Date Pickers */}
      <h3 className="text-lg font-medium text-teal-700 mb-2">Select Time Period</h3>
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">Start Date</label>
          <DatePicker
            selected={startDate}
            onChange={date => setStartDate(date)}
            maxDate={new Date()}
            className="border rounded px-3 py-2 w-48"
            dateFormat="dd-MM-yyyy"
            placeholderText="Select start date"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">End Date</label>
          <DatePicker
            selected={endDate}
            onChange={date => setEndDate(date)}
            minDate={startDate}
            maxDate={new Date()}
            className="border rounded px-3 py-2 w-48"
            dateFormat="dd-MM-yyyy"
            placeholderText="Select end date"
          />
        </div>

        <button
          onClick={handleAnalyse}
          disabled={loading || !startDate || !endDate}
          className={`mt-2 md:mt-5 bg-teal-600 text-white px-6 py-2 rounded shadow hover:bg-teal-700 transition ${
            (!startDate || !endDate || loading) && 'opacity-50 cursor-not-allowed'
          }`}
        >
          {loading ? <LoaderCircle className="animate-spin h-5 w-5 inline" /> : 'Analyse'}
        </button>
      </div>

      {/* Date Range Display */}
      {startDate && endDate && (
        <p className="text-sm text-teal-700">
          Analyzing from <strong>{format(startDate, 'dd MMM yyyy')}</strong> to{' '}
          <strong>{format(endDate, 'dd MMM yyyy')}</strong>
        </p>
      )}

      {/* Category Cards */}
     <h2 className="text-lg font-medium text-teal-700 mb-2">Selected Symptoms</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(categoryData).map(([category, symptoms]) => (
          <div
            key={category}
            className="bg-teal-100 rounded-xl shadow-md p-4 min-h-[120px] flex flex-col"
          >
            <h3 className="text-teal-800 font-semibold text-md mb-2">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {symptoms.map((symptom, idx) => (
                <span
                  key={idx}
                  className="text-sm bg-white px-2 py-1 rounded shadow text-teal-700 border border-teal-300"
                >
                  {symptom}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Symptom Frequency Chart */}
      {symptomFreq.length > 0 && (
        <div className="w-full h-60 relative bg-gray-50 p-4 rounded-lg shadow">
          <h3 className="text-lg font-medium text-teal-700 mb-2">Symptom Frequency</h3>
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-70 z-10 rounded-lg">
              <LoaderCircle className="animate-spin h-8 w-8 text-teal-600" />
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[...symptomFreq].sort((a, b) => b.count - a.count)}
                layout="vertical"
                margin={{ top: 10, bottom: 10, left: 60, right: 10 }}
              >
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" tick={{ fill: '#0f766e' }} />
                <Tooltip />
                <Bar dataKey="count" fill="url(#tealGradient)">
                  <LabelList dataKey="count" position="right" fill="#0f766e" />
                </Bar>
                <defs>
                  <linearGradient id="tealGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#99f6e4" />
                    <stop offset="100%" stopColor="#0d9488" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      )}

      {/* Possible Causes */}
      {possibleCauses.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-medium text-teal-700">Possible Causes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {possibleCauses.map((cause, index) => (
              <div
                key={index}
                className="rounded-xl p-4 text-white shadow-md transition transform hover:scale-105 hover:shadow-lg"
                style={{ backgroundColor: `rgba(13, 148, 136, ${0.3 + cause.percentage / 200})` }}
                title={`${cause.name}: ${cause.percentage}%`}
              >
                <h4 className="text-md font-semibold">{cause.name}</h4>
                <p className="text-sm">{cause.percentage}% likelihood</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Analyse;
