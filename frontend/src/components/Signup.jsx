// src/components/Signup.jsx
import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import app from "../firebase";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, X } from "lucide-react";
import heroBg from "../assets/hero-bg.jpg";

export default function Signup() {
  const auth = getAuth(app);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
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

          <h2 className="text-3xl font-bold text-center text-teal-700 mb-6">Sign Up</h2>

          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-md pr-10 focus:outline-none focus:ring-2 focus:ring-teal-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute top-2.5 right-2.5 text-gray-500">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button type="submit" className="w-full bg-teal-500 text-white py-2 rounded-md hover:bg-teal-600 transition">
              Sign Up
            </button>
          </form>
      
          {/* OR Divider */}
          <div className="my-4 flex items-center justify-center text-gray-400">
            <span className="border-t border-gray-300 flex-grow mr-2"></span>
            or sign up with
            <span className="border-t border-gray-300 flex-grow ml-2"></span>
          </div>
          {/* Login Link */}
          <p className="text-sm text-center mt-4">
               Already have an account?{" "}
          <span onClick={() => navigate("/login")} className="text-teal-600 cursor-pointer hover:underline">
              Log in
          </span>
          </p>

          {/* Social Buttons (UI Only for now) */}
          <div className="flex justify-center gap-4">
            <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
              <img src="/google-icon.svg" alt="Google" className="w-5 h-5" />
            </button>
            <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
              <img src="/facebook-icon.svg" alt="Facebook" className="w-5 h-5" />
            </button>
          </div>

          {/* Footer */}
          <p className="text-xs text-center text-gray-500 mt-6">
            By signing up, you agree to our <span className="underline">Terms</span> and <span className="underline">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
