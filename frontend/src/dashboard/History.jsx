import { useState } from "react";
import { CalendarDays, Download, Filter, Pencil, X } from "lucide-react";
import { Link } from "react-router-dom";

const dummyLogs = [
  {
    id: 1,
    date: "28-07-2025",
    time: "14:23",
    symptoms: ["Cough", "Fever"],
    severity: "Moderate",
  },
  {
    id: 2,
    date: "28-07-2025",
    time: "09:45",
    symptoms: ["Headache"],
    severity: "Mild",
  },
  {
    id: 3,
    date: "27-07-2025",
    time: "18:10",
    symptoms: ["Fatigue", "Anxiety"],
    severity: "Severe",
  },
];

const severityColors = {
  Mild: "bg-green-100 text-green-700",
  Moderate: "bg-yellow-100 text-yellow-700",
  Severe: "bg-red-100 text-red-700",
};

export default function History() {
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    symptom: "",
  });

  const handleDownload = (type) => {
    const base = "http://localhost:5174"; // replace with your deployed origin
    const file =
      type === "csv"
        ? `${base}/symptom_logs.csv`
        : `${base}/symptom_logs.pdf`;
    window.open(file, "_blank");
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({ from: "", to: "", symptom: "" });
    setShowFilter(false);
  };

  const applyFilters = () => {
    setShowFilter(false);
  };

  const isDateInRange = (dateStr, from, to) => {
    const [d, m, y] = dateStr.split("-");
    const date = new Date(`${y}-${m}-${d}`);
    const fromDate = from ? new Date(from) : null;
    const toDate = to ? new Date(to) : null;

    if (fromDate && date < fromDate) return false;
    if (toDate && date > toDate) return false;
    return true;
  };

  const filteredLogs = dummyLogs.filter((log) => {
    const symptomMatch = filters.symptom
      ? log.symptoms.some((sym) =>
          sym.toLowerCase().includes(filters.symptom.toLowerCase())
        )
      : true;

    const dateMatch = isDateInRange(log.date, filters.from, filters.to);

    return symptomMatch && dateMatch;
  });

  return (
    <div className="p-6 text-gray-800">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Symptom Log History</h2>
        <div className="flex gap-3">
          <button
            onClick={() => setShowFilter(true)}
            className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700 transition"
          >
            <Filter size={18} />
            Filter
          </button>
          <div className="relative group">
            <button className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700 transition">
              <Download size={18} />
              Export
            </button>
            <div className="absolute top-12 right-0 bg-white shadow rounded w-32 hidden group-hover:block z-10">
              <button
                onClick={() => handleDownload("csv")}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
              >
                Export CSV
              </button>
              <button
                onClick={() => handleDownload("pdf")}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
              >
                Export PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 overflow-y-auto max-h-[65vh] pr-2">
        {filteredLogs.length > 0 ? (
          filteredLogs.map((log) => (
            <div
              key={log.id}
              className="bg-white shadow rounded p-4 flex justify-between items-start"
            >
              <div>
                <p className="font-medium text-teal-700">
                  {log.date} at {log.time}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {log.symptoms.join(", ")}
                </p>
                <span
                  className={`inline-block mt-2 px-2 py-1 text-xs font-semibold rounded ${severityColors[log.severity]}`}
                >
                  {log.severity}
                </span>
              </div>
              <Link
                to={`/dashboard/logsymptoms?edit=${log.id}`}
                className="text-teal-600 hover:text-teal-800"
                title="Edit this log"
              >
                <Pencil size={18} />
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 italic">
            No logs match the selected filters.
          </p>
        )}
      </div>

      {showFilter && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-xl w-[90%] max-w-md space-y-4 relative">
            <button
              onClick={() => setShowFilter(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-600"
              title="Close"
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
              <Filter size={18} />
              Filter Logs
            </h3>

            <div>
              <label className="block text-sm font-medium">From Date</label>
              <input
                type="date"
                name="from"
                value={filters.from}
                onChange={handleFilterChange}
                className="w-full mt-1 border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">To Date</label>
              <input
                type="date"
                name="to"
                value={filters.to}
                onChange={handleFilterChange}
                className="w-full mt-1 border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Symptom</label>
              <input
                type="text"
                name="symptom"
                value={filters.symptom}
                onChange={handleFilterChange}
                placeholder="e.g., Headache"
                className="w-full mt-1 border rounded px-3 py-2"
              />
            </div>

            <div className="flex justify-between pt-3">
              <button
                onClick={applyFilters}
                className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700"
              >
                Apply
              </button>
              <button
                onClick={clearFilters}
                className="text-gray-600 hover:text-red-600"
              >
                Clear & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
