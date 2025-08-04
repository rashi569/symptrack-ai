import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ResetPassword from "./components/ResetPassword";
import DashBoardLayout from "./dashboard/DashBoardLayout";
import Home from "./dashboard/Home";
import Profile from "./dashboard/Profile";
import Log from "./dashboard/LogSymptoms";
import History from "./dashboard/History";
import Analyse from "./dashboard/Analyse";
import Settings from "./dashboard/Settings";
import Feedback from "./dashboard/Feedback";
import Support from "./dashboard/Support";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Dashboard routes */}
        <Route path="/dashboard" element={<DashBoardLayout />}>
          <Route index element={<Home />} />
          <Route path="profile" element={<Profile />} />
          <Route path="log" element={<Log />} />
          <Route path="history" element={<History />} />
          <Route path="analyse" element={<Analyse />} />
          <Route path="settings" element={<Settings />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="support" element={<Support />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
