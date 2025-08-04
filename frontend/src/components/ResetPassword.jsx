import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import heroBg from "../assets/hero-bg.jpg";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent!");
      navigate("/login");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="relative min-h-screen bg-cover bg-center" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="absolute inset-0 bg-teal-100/40 backdrop-blur-sm"></div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8 relative">

          {/* Close Button */}
          <button
            className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
            onClick={() => navigate("/")}
          >
            <X size={20} />
          </button>

          <h2 className="text-3xl font-bold text-center text-teal-700 mb-6">Reset Password</h2>

          <form onSubmit={handleReset} className="space-y-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" className="w-full bg-teal-500 text-white py-2 rounded-md hover:bg-teal-600 transition">
              Send Reset Email
            </button>
          </form>

          {/* Back to login */}
          <p className="text-sm text-center mt-4">
            Remember your password?{" "}
            <span onClick={() => navigate("/login")} className="text-teal-600 cursor-pointer hover:underline">
              Log in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
