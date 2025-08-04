import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { toast } from "react-hot-toast";

const dummyData = {
  predictedCauses: ["Migraine", "Sinusitis", "Tension Headache"],
  symptoms: [
    { category: "Neurological", name: "Headache", severity: "Severe" },
    { category: "ENT", name: "Facial Pressure", severity: "Mild" },
    { category: "General", name: "Fatigue", severity: "Moderate" },
  ],
};

const Feedback = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [confirmedCauses, setConfirmedCauses] = useState({});
  const [actualCause, setActualCause] = useState("");
  const [comment, setComment] = useState("");

  const allDatesSelected = startDate && endDate;
  const allAnswered =
    dummyData.predictedCauses.length === Object.keys(confirmedCauses).length;
  const allNo =
    allAnswered &&
    dummyData.predictedCauses.every((c) => confirmedCauses[c] === "No");

  const handleSubmit = () => {
    if (!allAnswered) {
      toast.error("Please answer Yes or No for all predictions.");
      return;
    }

    if (allNo && actualCause.trim() === "") {
      toast.error("Please specify the actual cause if none were correct.");
      return;
    }

    const feedbackData = {
      dateRange: {
        start: startDate,
        end: endDate,
      },
      symptoms: dummyData.symptoms,
      confirmedCauses,
      actualCause: allNo ? actualCause.trim() : null,
      comment,
    };

    console.log("Submitted Feedback:", feedbackData);
    toast.success("Thank you! Feedback submitted.");
    // TODO: Send to backend
  };

  return (
    <div className="p-6 text-gray-800 max-w-5xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6 text-teal-700">Help Us Improve!</h2>
      <h3 className="text-1xl font-semibold mb-6 text-teal-700">Enter the time period for which the symptom analysis was performed:</h3>

      {/* Date range selection */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Date
          </label>
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            className="border rounded px-3 py-2 w-full"
            maxDate={new Date()}
            dateFormat="dd-MM-yyyy"
            placeholderText="Select start date"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End Date
          </label>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            className="border rounded px-3 py-2 w-full"
            maxDate={new Date()}
            minDate={startDate}
            dateFormat="dd-MM-yyyy"
            placeholderText="Select end date"
          />
        </div>
      </div>

      {/* Show rest only after date is picked */}
      {allDatesSelected && (
        <>
          {/* Symptom Summary */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3">Symptoms Logged</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {dummyData.symptoms.map((symptom, index) => (
                <div
                  key={index}
                  className="bg-teal-50 rounded-lg p-3 shadow border border-teal-200"
                >
                  <h4 className="text-teal-800 font-semibold">
                    {symptom.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Category:</span>{" "}
                    {symptom.category}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Severity:</span>{" "}
                    {symptom.severity}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Predicted Causes */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3">
              Were these predictions correct?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {dummyData.predictedCauses.map((cause, index) => (
                <div
                  key={index}
                  className="bg-white shadow-md rounded-lg p-4 border border-teal-100"
                >
                  <h4 className="font-semibold text-teal-700 mb-2">{cause}</h4>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-1">
                      <input
                        type="radio"
                        name={`cause-${index}`}
                        value="yes"
                        checked={confirmedCauses[cause] === "Yes"}
                        onChange={() =>
                          setConfirmedCauses((prev) => ({
                            ...prev,
                            [cause]: "Yes",
                          }))
                        }
                        className="accent-teal-600"
                      />
                      Yes
                    </label>
                    <label className="flex items-center gap-1">
                      <input
                        type="radio"
                        name={`cause-${index}`}
                        value="no"
                        checked={confirmedCauses[cause] === "No"}
                        onChange={() =>
                          setConfirmedCauses((prev) => ({
                            ...prev,
                            [cause]: "No",
                          }))
                        }
                        className="accent-red-500"
                      />
                      No
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actual Cause input if all marked No */}
          {allNo && (
            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium text-gray-700">
                What was the actual cause or condition?
              </label>
              <input
                type="text"
                value={actualCause}
                onChange={(e) => setActualCause(e.target.value)}
                placeholder="Enter correct condition or symptom"
                className="w-full px-4 py-2 border rounded-md shadow-sm"
              />
            </div>
          )}

          {/* Comments */}
          <div className="mb-6">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Additional Feedback / Comments
            </label>
            <textarea
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="Write here..."
            ></textarea>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition"
          >
            Submit Feedback
          </button>
        </>
      )}
    </div>
  );
};

export default Feedback;
