// src/App.js
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import LandingPage from "./pages/Home";
import About from "./pages/about";
import Contact from "./pages/Contact";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import StudentHome from "./pages/StudentHome";
import InstructorHome from "./pages/InstructorHome";
import Courses from "./pages/courses";
import ForgotPassword from "./pages/forgotPassword";
import UpdatePassword from "./pages/updatePassword";
import { useEffect } from "react";

// Separate component to handle conditional navbar logic
function AppContent() {
  const location = useLocation();

  // Define routes where Navbar should appear
  const showNavbarRoutes = ["/", "/about", "/contact", "/courses", "/signup", "/login"];
  const shouldShowNavbar = showNavbarRoutes.includes(location.pathname);

  useEffect(() => {
    // Scroll to top on route change (optional, but nice UX)
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      {/* Show Navbar only on public pages */}
      {shouldShowNavbar && <Navbar />}

      <Routes>
        {/* 🏠 Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* ℹ️ About Page */}
        <Route path="/about" element={<About />} />

        {/* 📞 Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* 🧠 Courses Page */}
        <Route path="/courses" element={<Courses />} />

        {/* ✍️ Signup Page */}
        <Route path="/signup" element={<Signup />} />

        {/* 🔐 Login Page */}
        <Route path="/login" element={<Login />} />

        {/* 👨‍🏫 Forgot Password */}
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* 👨‍🏫 Update Password */}
        <Route path="/update-password/:token" element={<UpdatePassword />} />

        {/* 👨‍🎓 Student Dashboard */}
        <Route path="/student/home" element={<StudentHome />} />

        {/* 👨‍🏫 Instructor Dashboard */}
        <Route path="/instructor/home" element={<InstructorHome />} />

        {/* ❌ 404 */}
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
