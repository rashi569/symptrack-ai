// Support.jsx
import React from "react";
import { Mail, Bug, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function Support() {
  return (
    <div className="p-6 text-gray-800">
      <h2 className="text-3xl font-semibold mb-4 text-teal-700">Support</h2>

      <p className="mb-4">Need help using SympTrack AI? We’re here to assist you!</p>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-xl font-medium flex items-center mb-2">
            <Bug className="w-5 h-5 mr-2 text-teal-600" /> Report a Bug
          </h3>
          <p className="text-sm mb-2">
            Found something not working as expected? Let us know!
          </p>
          <Link
            to="/contact"
            className="text-teal-700 underline text-sm"
          >
            Report via Contact Form
          </Link>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-xl font-medium flex items-center mb-2">
            <HelpCircle className="w-5 h-5 mr-2 text-teal-600" /> FAQs & Help
          </h3>
          <ul className="text-sm list-disc ml-5 space-y-1">
            <li>How to log symptoms?</li>
            <li>How is the prediction made?</li>
            <li>How to reset password?</li>
          </ul>
        </div>

        <div className="bg-white p-4 rounded shadow col-span-full">
          <h3 className="text-xl font-medium flex items-center mb-2">
            <Mail className="w-5 h-5 mr-2 text-teal-600" /> Contact Us
          </h3>
          <p className="text-sm">
            Can’t find your answer? Email us or use our{" "}
            <Link to="/contact" className="text-teal-700 underline">
              contact form
            </Link>{" "}
            for support.
          </p>
        </div>
      </div>
    </div>
  );
}
