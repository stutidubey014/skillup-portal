import { motion, useAnimation } from "framer-motion";
import {
  User,
  LogOut, 
  BookOpen, 
  Star, 
  DollarSign, 
  Edit, 
  Users, 
  Menu,
  X,
  Sun,
  Moon,
  TrendingUp, 
} from "lucide-react";
import React, { useState, useEffect, useContext } from "react";

// --- 1. Dark Mode Context Setup (Reused) ---
const DarkModeContext = React.createContext(null);

const useDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedMode = localStorage.getItem("darkMode");
      return savedMode ? JSON.parse(savedMode) : window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("darkMode", "false");
    }
    document.documentElement.classList.add('transition-colors', 'duration-500');
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  return { isDarkMode, toggleDarkMode };
};

// --- Dark Mode Provider (Reused) ---
const DarkModeProvider = ({ children }) => {
  const darkMode = useDarkMode();
  return (
    <DarkModeContext.Provider value={darkMode}>
      {children}
    </DarkModeContext.Provider>
  );
};

// --- Dummy Data (Instructor Focus) ---
const INSTRUCTOR_NAME = "Instructor"; 
const navItems = [
  { icon: <TrendingUp />, title: "Dashboard", link: "/instructor/dashboard" }, // Correct link
  { icon: <DollarSign />, title: "Earnings & Payouts", link: "/instructor/earnings" }, // Correct link
  { icon: <BookOpen />, title: "Course Management", link: "/instructor/courses" }, // Correct link
  { icon: <Star />, title: "Reviews & Feedback", link: "/instructor/reviews" }, // Correct link
  { icon: <Edit />, title: "Profile & Settings", link: "/instructor/profile" }, // Correct link
];

const analyticsData = {
    totalStudents: 15400,
    averageRating: 4.6,
    totalCourses: 7,
    monthlyEarnings: "₹75,980",
};

const topCourse = {
    title: "Data Structures in Java",
    students: 5200,
    rating: 4.7,
    views: 125000,
};

const recentFeedback = [
    { course: "React.js Advanced", text: "Clear and concise explanation of custom hooks. Excellent!", rating: 5 },
    { course: "Data Structures in Java", text: "The complexity analysis section was confusing.", rating: 3 },
    { course: "Python for Beginners", text: "Great pace for new coders.", rating: 4 },
];

// --- Framer Motion Variants (Reused) ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// --- Dynamic Greeting Component (Emoji Removed) ---
const AnimatedGreeting = ({ text }) => {
    const controls = useAnimation();
    const characters = Array.from(text);

    useEffect(() => {
        controls.start((i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.05 + 0.5, duration: 0.3, type: "spring", damping: 10, stiffness: 100 },
        }));
    }, [controls, text]);

    return (
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-800 dark:text-gray-50">
            Welcome back,{" "}
            <span className="text-indigo-600 dark:text-indigo-400 inline-flex flex-wrap">
                {characters.map((char, index) => (
                    <motion.span
                        key={index}
                        custom={index}
                        initial={{ opacity: 0, y: 50 }}
                        animate={controls}
                        className="inline-block"
                    >
                        {char === " " ? "\u00A0" : char}
                    </motion.span>
                ))}
            </span>
        </h1>
    );
};


// ---------------------------------------------
// --- The Main Instructor Component (Satisfying Look) ---
// ---------------------------------------------
const InstructorDashboardContent = () => {
  const { isDarkMode, toggleDarkMode } = useContext(DarkModeContext);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 🚨 YOUR API-DRIVEN LOGOUT LOGIC IMPLEMENTATION 🚨
const handleLogout = async (e) => {
  e.preventDefault();
  try {
    console.log("Attempting API logout...");
    // 1. Call backend to invalidate server session (sends cookies due to 'credentials: include')
    const response = await fetch("http://localhost:4000/api/v1/auth/logout", {
    method: "POST",
    credentials: "include", 
    });
    // Check if the request was successful
    if (response.ok) {
    console.log("Server session cleared. Clearing local data...");
    localStorage.clear(); // 2. Clear client-side data
    // 3. Redirect the user
    window.location.href = "/login"; 
  } 
  else {
    console.error("Logout API failed with status:", response.status);
   // Handle non-200 responses (e.g., if token was already invalid)
  localStorage.clear(); // Still clear local data for safety
  window.location.href = "/login"; // Redirect anyway
  }
  } catch (error) {
  console.error("Logout network error:", error);
  alert("Logout failed due to a network error. Redirecting to login.");
  localStorage.clear(); // Clear local data and redirect as a fallback
  window.location.href = "/login";
  }
};

  // --- Reusable Nav Link Component (Refined Style) ---
  // 🟢 FIX: Added 'link' prop and used it for href
  const NavLink = ({ icon, title, isActive = false, onClick, link }) => (
  <motion.a
    // 🟢 CORRECTION: Use the provided 'link' or '#' as a fallback
    href={link || "#"} 
    className={`flex items-center p-3 rounded-lg transition-colors duration-200 ${
    isActive? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/30 dark:shadow-indigo-900/50 font-semibold"
    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-indigo-600 dark:hover:text-indigo-400"}`}  
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick} 
    >
    <div className="w-5 h-5 mr-3">{icon}</div>
    <span className="text-base">{title}</span>
    </motion.a>
  );

  // --- Instructor Stat Card Component (Enhanced Shadow/Ring) ---
  const StatCard = ({ icon, label, value, colorClass }) => (
      <motion.div
        variants={itemVariants}
        // Softer, deeper shadow on the card
        className={`bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl hover:shadow-3xl transition duration-300 ring-2 ring-inset ${colorClass} ring-opacity-10 dark:ring-opacity-20`}
        whileHover={{ y: -4, boxShadow: isDarkMode ? "0 10px 30px rgba(99, 102, 241, 0.4)" : "0 10px 30px rgba(0, 0, 0, 0.1)" }}
      >
        <div className={`p-3 rounded-xl inline-block ${colorClass.replace('ring-', 'bg-')} bg-opacity-20 mb-3`}>
            {React.cloneElement(icon, { className: `w-6 h-6 ${colorClass.replace('ring-', 'text-')}` })}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{label}</p>
        <p className="text-4xl font-extrabold text-gray-800 dark:text-gray-50 mt-1">{value}</p>
      </motion.div>
  );


  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-500 font-sans">
      
      {/* --- Sidebar (Desktop) --- */}
      <motion.div
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden lg:flex flex-col w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-8 shadow-2xl z-20"
      >
        <div className="text-3xl font-black text-indigo-600 tracking-wider mb-12">
          SkillUp Creator<span className="text-sky-500">.</span>
        </div>

        <nav className="flex-grow space-y-3"> 
          {navItems.map((item) => (
            <NavLink
              key={item.title}
              icon={item.icon}
              title={item.title}
              link={item.link} // 🟢 CORRECTION: Pass the link here
              isActive={item.title === "Dashboard"}
            />
          ))}
        </nav>

        <div className="mt-12 border-t border-gray-200 dark:border-gray-700 pt-6">
        {/* Logout Handler (uses onClick) */}
        <NavLink 
          icon={<LogOut className="w-5 h-5" />} 
          title="Logout" 
          link="#" // Set to '#' as it's a click handler
          isActive={false} 
          onClick={handleLogout}
        />
        </div>
      </motion.div>

      {/* --- Mobile Sidebar (Reused) --- */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: isSidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 p-6 shadow-xl z-50 lg:hidden flex flex-col"
      >
         <div className="flex justify-between items-center mb-10">
          <div className="text-3xl font-black text-indigo-600 tracking-wider">Creator</div>
          <button onClick={() => setIsSidebarOpen(false)}>
            <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
        <nav className="flex-grow space-y-2">
          {navItems.map((item) => (
            <NavLink 
              key={item.title} 
              icon={item.icon} 
              title={item.title} 
              link={item.link} // 🟢 CORRECTION: Pass the link here
              isActive={item.title === "Dashboard"}
            />
          ))}
        </nav>
        <div className="mt-8 border-t dark:border-gray-700 pt-4">
          {/* Logout Handler (uses onClick) */}
          <NavLink 
            icon={<LogOut className="w-5 h-5" />} 
            title="Logout" 
            link="#" // Set to '#' as it's a click handler
            isActive={false}
            onClick={handleLogout}
          />
        </div>
      </motion.div>
      {isSidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>}

      {/* --- Main Content Area --- */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* --- Top Bar (Header) --- */}
        <header className="flex justify-between items-center px-8 py-5 bg-white dark:bg-gray-800 shadow-md dark:shadow-xl sticky top-0 z-10">
          <button
            className="lg:hidden p-2 text-gray-600 dark:text-gray-300"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="text-xl font-bold text-gray-800 dark:text-gray-100 tracking-tight lg:hidden">Dashboard</div>

          <div className="flex items-center gap-6 ml-auto">
            {/* Dark Mode Toggle (Subtle Glow on Hover) */}
            <motion.button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-indigo-600 dark:text-sky-400 bg-gray-100 dark:bg-gray-700/50 transition shadow-inner dark:shadow-none"
              aria-label="Toggle Dark Mode"
              whileTap={{ scale: 0.8 }}
              whileHover={{ scale: 1.05, boxShadow: isDarkMode ? "0 0 10px rgba(99, 102, 241, 0.5)" : "0 0 5px rgba(0, 0, 0, 0.1)"}}
            >
              <motion.div
                key={isDarkMode ? "sun" : "moon"}
                initial={{ rotate: -180, scale: 0.5 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </motion.div>
            </motion.button>

            <div className="flex items-center gap-3">
              <User className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              <span className="font-semibold text-gray-700 dark:text-gray-300 hidden sm:inline">{INSTRUCTOR_NAME}</span>
            </div>
          </div>
        </header>

        {/* --- Dashboard Body --- */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 md:p-12">
          
          {/* --- Hero/Welcome (Clean, No Emoji) --- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <AnimatedGreeting text={INSTRUCTOR_NAME} /> 
            <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 font-light">
              **Maximize your impact.** Analyze performance, manage courses, and review feedback.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            
            {/* --- Key Performance Indicators (KPI) Cards --- */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 border-b border-indigo-200 dark:border-gray-700 pb-2">
                Your Academy Performance
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                  icon={<DollarSign />} 
                  label="Monthly Earnings" 
                  value={analyticsData.monthlyEarnings} 
                  colorClass="text-green-600 ring-green-600" 
                />
                <StatCard 
                  icon={<Users />} 
                  label="Total Students" 
                  value={analyticsData.totalStudents.toLocaleString()} 
                  colorClass="text-blue-600 ring-blue-600" 
                />
                <StatCard 
                  icon={<Star />} 
                  label="Average Rating" 
                  value={analyticsData.averageRating} 
                  colorClass="text-yellow-600 ring-yellow-600" 
                />
                <StatCard 
                  icon={<BookOpen />} 
                  label="Active Courses" 
                  value={analyticsData.totalCourses} 
                  colorClass="text-indigo-600 ring-indigo-600" 
                />
              </div>
            </section>

            {/* --- Top Course Performance Card (Refined Layout) --- */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 border-b border-indigo-200 dark:border-gray-700 pb-2">
                Top Course Deep Dive
              </h2>
              <motion.div
                variants={itemVariants}
                // Subtle gradient background on hover for a satisfying effect
                className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border border-transparent hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 flex flex-col lg:flex-row justify-between items-start lg:items-center"
              >
                <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">{topCourse.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-lg mb-4 font-light">
                        This course is your main driver for enrollment and visibility.
                    </p>
                    <div className="grid grid-cols-3 gap-6 text-center mt-6 max-w-lg">
                        <div className="border-r border-gray-200 dark:border-gray-700 pr-6">
                            <p className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">{topCourse.students.toLocaleString()}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium tracking-wider">ENROLLED</p>
                        </div>
                        <div className="border-r border-gray-200 dark:border-gray-700 pr-6">
                            <p className="text-3xl font-extrabold text-yellow-600 dark:text-yellow-400">{topCourse.rating}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium tracking-wider">RATING</p>
                        </div>
                        <div>
                            <p className="text-3xl font-extrabold text-green-600 dark:text-green-400">{topCourse.views.toLocaleString()}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium tracking-wider">VIEWS</p>
                        </div>
                    </div>
                </div>
                <div className="mt-8 lg:mt-0 lg:ml-8 flex flex-col space-y-3 w-full lg:w-auto min-w-[200px]">
                    <button className="w-full px-6 py-3 text-base bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/50 hover:bg-indigo-700 transition font-bold tracking-wide">
                        View Full Insights &rarr;
                    </button>
                    <button className="w-full px-6 py-3 text-base border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-50 dark:hover:bg-gray-700 transition font-bold">
                        Edit Content
                    </button>
                </div>
              </motion.div>
            </section>

            {/* --- Recent Feedback (Cleaned Up Cards) --- */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 border-b border-indigo-200 dark:border-gray-700 pb-2">
                Recent Student Feedback
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {recentFeedback.map((feedback, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    // Thicker border top for emphasis
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5 transition border-t-6 border-indigo-500/50 dark:border-indigo-400/50"
                    whileHover={{ scale: 1.02, boxShadow: isDarkMode ? "0 8px 15px rgba(0, 0, 0, 0.4)" : "0 8px 15px rgba(0, 0, 0, 0.08)" }}
                  >
                    <div className="flex justify-between items-start mb-3">
                        <span className="text-sm font-semibold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">{feedback.course}</span>
                        <div className="flex items-center text-sm font-bold text-yellow-500">
                            {Array.from({ length: 5 }, (_, i) => (
                                <Star 
                                    key={i} 
                                    className={`w-4 h-4 ml-0.5 transition-colors ${i < feedback.rating ? 'fill-yellow-500 text-yellow-500' : 'fill-gray-300 text-gray-300 dark:fill-gray-600 dark:text-gray-600'}`} 
                                />
                            ))}
                        </div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 italic text-base">
                        "{feedback.text}"
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="text-center mt-10">
                <motion.button
                    className="px-8 py-3 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-50 dark:hover:bg-gray-700 transition font-bold text-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                  View All {analyticsData.totalStudents} Reviews &rarr;
                </motion.button>
              </div>
            </section>

          </motion.div>
        </main>
      </div>
    </div>
  );
};

// Exporting the component wrapped in the DarkModeProvider
export default function InstructorDashboard() {
  return (
    <DarkModeProvider>
      <InstructorDashboardContent />
    </DarkModeProvider>
  );
}