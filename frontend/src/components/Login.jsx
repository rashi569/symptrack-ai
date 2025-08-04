import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, X } from "lucide-react";
import heroBg from "../assets/hero-bg.jpg";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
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

          <h2 className="text-3xl font-bold text-center text-teal-700 mb-6">Log In</h2>

          <form onSubmit={handleLogin} className="space-y-4">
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

            <button type="submit" className="w-full bg-teal-500 text-white py-2 rounded-md hover:bg-teal-600 transition">
              Log In
            </button>
          </form>

          {/* Forgot Password Link */}
          <p className="text-sm text-center mt-4">
            Forgot your password?{" "}
            <span onClick={() => navigate("/reset-password")} className="text-teal-600 cursor-pointer hover:underline">
              Reset here
            </span>
          </p>

          {/* OR Divider */}
          <div className="my-4 flex items-center justify-center text-gray-400">
            <span className="border-t border-gray-300 flex-grow mr-2"></span>
            or log in with
            <span className="border-t border-gray-300 flex-grow ml-2"></span>
          </div>

          {/* Social Buttons */}
          <div className="flex justify-center gap-4">
            <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
              <img src="/google-icon.svg" alt="Google" className="w-5 h-5" />
            </button>
            <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
              <img src="/facebook-icon.svg" alt="Facebook" className="w-5 h-5" />
            </button>
          </div>

          {/* Signup Redirect */}
          <p className="text-sm text-center mt-4">
            Don't have an account?{" "}
            <span onClick={() => navigate("/signup")} className="text-teal-600 cursor-pointer hover:underline">
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
