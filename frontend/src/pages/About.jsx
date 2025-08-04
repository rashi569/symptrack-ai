import React from "react";

export default function AboutUs() {
  return (
    <div className="p-6 text-gray-800">
      <div className="bg-white rounded shadow-md p-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-teal-700">About SympTrack AI</h2>
        <p className="mb-4 text-lg leading-relaxed">
          SympTrack AI is your personal health journal and symptom analyzer. Our mission is to
          help users track how they feel daily, analyze their symptoms intelligently, and provide
          early insights into possible health conditions.
        </p>

        <p className="mb-4 text-lg">
          With features like:
        </p>
        <ul className="list-disc pl-6 text-md mb-4">
          <li>Daily symptom logging with severity levels</li>
          <li>AI-powered disease predictions</li>
          <li>Insightful dashboards and health patterns</li>
          <li>User-controlled feedback loop for better accuracy</li>
        </ul>

        <p className="text-lg">
          SympTrack AI empowers users to take control of their health. It’s not a substitute for
          medical diagnosis, but a companion to help you stay informed and aware.
        </p>
      </div>
    </div>
  );
}
