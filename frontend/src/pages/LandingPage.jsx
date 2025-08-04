import React from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Brain,
  LineChart,
  ShieldCheck,
} from "lucide-react";
import heroBg from "./assets/hero-bg.jpg"; // Replace with your image path
//import "./LandingPage.css"; // Optional for background image styling

const features = [
  { icon: <Activity size={32} />, title: "Log Symptoms" },
  { icon: <Brain size={32} />, title: "AI Predictions" },
  { icon: <LineChart size={32} />, title: "Track Progress" },
  { icon: <ShieldCheck size={32} />, title: "Secure & Private" },
];

const testimonials = [
  {
    name: "Aarav Patel",
    text: "Helped me catch an issue early. Very useful!",
    img: "https://i.pravatar.cc/100?img=1",
    location: "Delhi, India",
  },
  {
    name: "Mira Sharma",
    text: "Loved the AI insights. Super intuitive.",
    img: "https://i.pravatar.cc/100?img=2",
    location: "Mumbai, India",
  },
  {
    name: "Ravi Khanna",
    text: "Clean UI and very helpful tracker.",
    img: "https://i.pravatar.cc/100?img=3",
    location: "Pune, India",
  },
  {
    name: "Zoya Khan",
    text: "Easy to use and quite accurate too!",
    img: "https://i.pravatar.cc/100?img=4",
    location: "Lucknow, India",
  },
  
];

const LandingPage = () => {
  return (
    <div className="bg-white text-gray-800 font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center px-6 py-4 shadow-md bg-white sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-teal-500">SympTrack AI</h1>
<nav className="space-x-4 text-sm flex">
  <Link to="/about" className="hover:text-teal-500">About Us</Link>
  <Link to="/contact" className="hover:text-teal-500">Contact Us</Link>
  <Link to="/login" className="hover:text-teal-500">Login</Link>
  <Link to="/signup" className="hover:text-teal-500">Sign Up</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative text-center py-20 px-6">
        <img src={heroBg} alt="Hero" className="absolute inset-0 w-full h-full object-cover opacity-50 z-0" />
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">Track Your Symptoms Early</h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">Log symptoms, track changes, and discover possible causes with smart AI insights.</p>
          <button className="bg-teal-500 px-6 py-2 rounded font-medium hover:bg-teal-600 text-white">Get Started</button>
          <p className="text-xs text-gray-500 mt-3 italic">*This is not a substitute for professional medical advice.</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-14 px-6 bg-teal-50">
        <h3 className="text-3xl font-semibold text-center mb-10 text-teal-600">Key Features</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg text-center shadow hover:shadow-md transition">
              <div className="flex justify-center mb-4 text-teal-500 text-4xl">{feature.icon}</div>
              <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
              <p className="text-gray-500 text-sm">Brief description of the feature.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-14 px-6 bg-white">
        <h3 className="text-3xl font-semibold text-center mb-10 text-teal-600">What Users Say</h3>
        <div className="relative max-w-6xl mx-auto">
          <div className="flex overflow-x-auto no-scrollbar gap-6 px-2">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="min-w-[250px] bg-teal-50 p-6 rounded-lg hover:scale-105 transition shadow"
              >
                <img src={t.img} alt={t.name} className="w-16 h-16 rounded-full mx-auto mb-4" />
                <p className="text-sm text-gray-700 mb-2 italic">“{t.text}”</p>
                <p className="text-sm font-medium text-teal-700">{t.name}</p>
                <p className="text-xs text-gray-500">{t.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-100 text-gray-700 text-sm py-6 px-6 mt-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start">
          <div>
            <p className="mb-2 text-teal-700 font-bold">SympTrack AI</p>
            <p>Disclaimer: This is not medical advice.</p>
            <p>123 Health St., Wellness City, Earth</p>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0 text-lg">
            <a href="#" className="hover:text-teal-500">🌐</a>
            <a href="#" className="hover:text-teal-500">🐦</a>
            <a href="#" className="hover:text-teal-500">📷</a>
            <a href="#" className="hover:text-teal-500">💼</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
