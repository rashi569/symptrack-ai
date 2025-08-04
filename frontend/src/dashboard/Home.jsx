// Dashboard.jsx
import React, { useState, useEffect } from "react";
import { getAuth } from "firebase/auth";
import { useAuth } from '../context/AuthContext';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, CartesianGrid } from 'recharts';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import '../styles/CalendarOverride.css';
import heroBg from '../assets/hero-bg.jpg';
import '../styles/customCalendar.css';

const summaryData = [
  { title: 'Total Logs', value: 12, bg: 'bg-teal-100' },
  { title: 'Current Streak', value: '4 days', bg: 'bg-teal-300' },
  { title: 'Max Streak', value: '7 days', bg: 'bg-teal-400' },
];

const possibleMatches = [
  { name: "Flu", confidence: 82 },
  { name: "Cold", confidence: 63 },
  { name: "COVID-19", confidence: 48 },
];

const data = [
  { symptom: 'Fever', count: 5 },
  { symptom: 'Cough', count: 3 },
  { symptom: 'Headache', count: 4 },
  { symptom: 'Fatigue', count: 2 },
  { symptom: 'Sore Throat', count: 3 },
];

const loggedDays = ["2025-07-25", "2025-07-27", "2025-07-28"]; // Example symptom days

const weekChartData = [
  { name: 'Flu', value: 80 },
  { name: 'Cough', value: 70 },
  { name: 'Cold', value: 60 },
];

const COLORS = ['#14b8a6', '#0d9488', '#0f766e'];

const Dashboard = () => {
  const { user } = useAuth();
  const today = new Date();

  const [displayName, setDisplayName] = useState("User");
  const [value, setValue] = useState(new Date());

useEffect(() => {
  const auth = getAuth();
  const user = auth.currentUser;
  if (user) {
    setDisplayName(user.displayName || "User");
  }
}, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Welcome Banner */}
      <div
        className="h-25 rounded-b-xl flex items-center justify-between px-6 text-teal-700"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div>
          <h2 className="text-2xl font-semibold">Welcome, {displayName}!</h2>
          <p className="text-sm">Stay consistent, and take care of your health.</p>
        </div>
        <div className="text-4xl">🩺</div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-3 gap-4 p-6">
        {/* Summary */}
        <div className="col-span-1 bg-white rounded-xl shadow p-4">
  <h3 className="font-semibold text-lg text-teal-700 mb-4">Summary</h3>
<div className="flex flex-col gap-3">
    {summaryData.map((item, i) => (
      <div
        key={i}
        className={`flex-1 rounded-lg text-center p-4 text-teal-900 font-medium ${item.bg}`}
      >
        <div className="text-sm">{item.title}</div>
        <div className="text-xl font-bold">{item.value}</div>
      </div>
    ))}
  </div>
</div>


       {/* Symptom Frequency Chart (Horizontal) */}
<div className="bg-white p-4 rounded-xl shadow h-full">
  <h2 className="text-lg font-semibold mb-4 text-teal-700">Symptom Frequency</h2>
  <ResponsiveContainer width="100%" height={250}>
    <BarChart 
      data={data} 
      layout="vertical"
      margin={{ top: 0, right: 20, left: 20, bottom: 0 }}
    >
      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
      <XAxis 
        type="number" 
        tick={{ fill: '#0f766e', fontSize: 12 }}
        allowDecimals={false}
      />
      <YAxis 
        type="category" 
        dataKey="symptom" 
        tick={{ fill: '#0f766e', fontSize: 12 }}
      />
      <Tooltip 
        contentStyle={{ backgroundColor: '#f0fdfa', borderColor: '#0f766e' }} 
      />
      <Bar 
        dataKey="count" 
        fill="#14b8a6" 
        barSize={20} 
        radius={[0, 6, 6, 0]} 
      />
    </BarChart>
  </ResponsiveContainer>
</div>

        {/* Calendar */}
        <div className="bg-white p-4 rounded-xl shadow w-full">
      <h2 className="text-lg font-semibold text-teal-700 mb-2">Symptom Calendar</h2>
      <Calendar
        onChange={setValue}
        value={value}
        tileClassName={({ date }) => {
  const formatted = date.toLocaleDateString("en-CA");
  return loggedDays.includes(formatted) ? "highlighted-day" : null;
}}
      />
    </div>

        {/* This Week + Possible Matches */}
<div className="col-span-2 bg-white rounded-xl shadow p-4 flex items-center justify-between space-x-4">
  {/* Half Donut Chart */}
  <div className="w-1/2">
    <h3 className="font-semibold text-lg text-teal-700 mb-4">This Week</h3>
   <ResponsiveContainer width="100%" height={200}>
  <PieChart>
    <Pie
  data={weekChartData}
  dataKey="value"
  nameKey="name"
  cx="50%"
  cy="100%"
  startAngle={180}
  endAngle={0}
  innerRadius={60}
  outerRadius={90}
  paddingAngle={4}
  labelLine={false}
  label={({ cx, cy, midAngle, innerRadius, outerRadius, name, value }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.65;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="teal-700"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={12}
      >
        {`${name} (${value})`}
      </text>
    );
  }}
>
  {weekChartData.map((entry, index) => (
    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
  ))}
</Pie>


    <Tooltip
      contentStyle={{
        backgroundColor: "white",
        borderRadius: "8px",
        fontSize: "0.9rem",
        border: "1px solid #ccc",
      }}
      formatter={(value, name) => [`${value} entries`, name]}
      labelStyle={{ fontWeight: "bold", color: "#14b8a6" }} // teal
    />
  </PieChart>
</ResponsiveContainer>

  </div>

  {/* Possible Matches */}
  <div className="w-1/2">
    <h3 className="font-semibold text-lg text-teal-700 mb-4">Possible Matches</h3>
    <div className="flex flex-col space-y-2">
     {possibleMatches.map((match, i) => (
        <div
          key={i}
          className="bg-teal-50 text-teal-900 font-medium rounded-xl p-3 text-sm flex justify-between items-center shadow-sm"
        >
          <span>{match.name}</span>
          <span className="text-base font-semibold">{match.confidence}%</span>
        </div>
      ))}
    </div>
  </div>
</div>

        {/* Last Logged Symptoms */}
        <div className="bg-white p-4 rounded-xl shadow w-full">
          <h3 className="font-semibold text-lg text-teal-700 mb-4">Last Logged Symptoms</h3>
          <div className="bg-white rounded-xl p-4 text-sm text-teal-800 space-y-1 font-size-24">
            <div>• Headache</div>
            <div>• Fatigue</div>
            <div>• Sore throat</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
