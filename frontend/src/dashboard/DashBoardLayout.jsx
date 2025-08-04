import React, { useState } from "react";
import { Outlet, useLocation, Link, useNavigate } from "react-router-dom";
import { LogOut, User, NotebookPen, LineChart, BarChart2, Settings, MessageCircleQuestion, LifeBuoy, Home } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import toast from "react-hot-toast";

const navItems = [
  { name: "Home", path: "/dashboard", icon: Home },
  { name: "Profile", path: "/dashboard/profile", icon: User },
  { name: "Log Symptoms", path: "/dashboard/log", icon: NotebookPen },
  { name: "History", path: "/dashboard/history", icon: LineChart },
  { name: "Analyse", path: "/dashboard/analyse", icon: BarChart2 },
  { name: "Settings", path: "/dashboard/settings", icon: Settings },
  { name: "Feedback", path: "/dashboard/feedback", icon: MessageCircleQuestion },
  { name: "Support", path: "/dashboard/support", icon: LifeBuoy },
];

const DashboardLayout = () => {
  const { currentUser: user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const handleConfirmLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (error) {
      toast.error("Failed to log out");
    }
  };

  return (
    <div className="flex min-h-screen bg-teal-500 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-teal-600 flex flex-col justify-between py-6 px-4">
        <div>
          <div className="mb-8">
            <div className="text-lg font-semibold">Hi, {user?.displayName || "User"}!</div>
            <div className="w-12 h-12 rounded-full bg-white mt-2 mx-auto" />
          </div>
          <nav className="space-y-2">
            {navItems.map(({ name, path, icon: Icon }) => {
              const isSelected = location.pathname === path;
              return (
                <Link
                  to={path}
                  key={name}
                  className={`flex items-center px-4 py-2 rounded-r-3xl transition-all
                    ${isSelected
                      ? "bg-gray-100 text-teal-600 font-semibold"
                      : "text-white hover:bg-teal-700"}`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {name}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center px-4 py-2 mt-6 rounded-md text-white hover:bg-red-600"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </button>
      </aside>

      {/* Main Section */}
      <main className="flex-1 flex flex-col bg-gray-100 text-black">
        <div className="flex-1 p-6 overflow-auto">
          <Outlet />
        </div>

        {/* Footer */}
        <footer className="bg-teal-100 text-gray-700 text-sm py-6 px-6">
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
      </main>

      {/* Logout Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-6 shadow-lg text-black max-w-sm w-full">
            <h2 className="text-lg font-semibold mb-4">Confirm Logout</h2>
            <p>Are you sure you want to log out?</p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLogout}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
