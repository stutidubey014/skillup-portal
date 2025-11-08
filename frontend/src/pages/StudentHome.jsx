import { motion, useAnimation } from "framer-motion";
import {
  User,
  LogOut,
  BookOpen,
  Compass,
  BarChart2,
  MessageSquare,
  Star,
  Heart,
  ShoppingCart,
  GraduationCap,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";
import React, { useState, useEffect, useContext } from "react";

// --- 1. Dark Mode Context Setup (Kept functional) ---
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
    document.documentElement.classList.add('transition-colors', 'duration-500'); // Slower transition for premium feel
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  return { isDarkMode, toggleDarkMode };
};

// --- Dark Mode Provider ---
const DarkModeProvider = ({ children }) => {
  const darkMode = useDarkMode();
  return (
    <DarkModeContext.Provider value={darkMode}>
      {children}
    </DarkModeContext.Provider>
  );
};

// --- Dummy Data ---
const STUDENT_NAME = "Abhishek Sharma"; 

const navItems = [
  { icon: <BookOpen />, title: "My Courses", link: "/my-courses" }, // Correct link
  { icon: <Compass />, title: "Browse Courses", link: "/courses" }, // Correct link
  { icon: <BarChart2 />, title: "Dashboard", link: "/dashboard" }, // Correct link
  { icon: <Heart />, title: "Wishlist", link: "/wishlist" }, // Correct link
  { icon: <ShoppingCart />, title: "Cart & Checkout", link: "/cart" }, // Correct link
  { icon: <User />, title: "Profile/Details", link: "/profile" }, // Correct link
];

const learningCourse = {
    title: "Mastering React.js",
    progress: 75,
    nextLesson: "React Hooks Deep Dive",
};

const recommendedCourses = [
    { title: "Data Structures in Java", instructor: "Anita Sharma", rating: 4.7, students: 950, price: "₹799" },
    { title: "Full-Stack Web Dev Bootcamp", instructor: "Raj Mehta", rating: 4.9, students: 2100, price: "₹1499" },
    { title: "UX/UI Design Principles", instructor: "Priya Singh", rating: 4.5, students: 1200, price: "₹599" },
];

// --- Framer Motion Variants (Kept effective) ---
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

// --- Dynamic Text Component (Indigo Palette) ---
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
            Welcome,{" "}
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
// --- The Main Component with Premium Design (Indigo Palette) ---
// ---------------------------------------------
const StudentHomeContent = () => {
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

  // --- Reusable Nav Link Component (Corrected) ---
  // 🟢 FIX: Added 'link' prop and used it for href
  const NavLink = ({ icon, title, isActive = false, onClick, link }) => (
  <motion.a
    // 🟢 CORRECTION: Use the provided 'link' or '#' as a fallback for click handlers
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

  // --- Quick Stat Card Component (Unchanged) ---
  const StatCard = ({ icon, label, value, colorClass }) => (
      <motion.div
        variants={itemVariants}
        // Elevated look: larger radius, strong subtle shadow, and border-ring
        className={`bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 ring-1 ring-inset ${colorClass} ring-opacity-20`}
        whileHover={{ y: -5 }}
      >
        <div className={`p-3 rounded-full inline-block ${colorClass.replace('border-', 'bg-')} bg-opacity-20 mb-3`}>
            {React.cloneElement(icon, { className: `w-6 h-6 ${colorClass.replace('ring-', 'text-')}` })}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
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
          SkillUp<span className="text-sky-500">.</span> {/* Using sky-500 as an accent */}
        </div>

        <nav className="flex-grow space-y-4">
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

      {/* --- Mobile Sidebar --- */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: isSidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 p-6 shadow-xl z-50 lg:hidden flex flex-col"
      >
         <div className="flex justify-between items-center mb-10">
          <div className="text-3xl font-black text-indigo-600 tracking-wider">SkillUp<span className="text-sky-500">.</span></div>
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
            {/* Dark Mode Toggle with enhanced animation */}
            <motion.button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-indigo-600 dark:text-sky-400 bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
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
              <span className="font-semibold text-gray-700 dark:text-gray-300 hidden sm:inline">{STUDENT_NAME}</span>
            </div>
          </div>
        </header>

        {/* --- Dashboard Body --- */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 md:p-12">
          
          {/* --- Hero/Welcome --- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <AnimatedGreeting text={STUDENT_NAME} /> 
            <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">
              **Stay on track.** Here's what's happening with your learning journey.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            
            {/* --- Continue Learning Card (Premium Look - Indigo Themed) --- */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 border-b border-indigo-200 dark:border-gray-700 pb-2">
                Continue Learning
              </h2>
              <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border border-transparent hover:border-indigo-500 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                  <div>
                    <p className="text-base font-medium text-indigo-500 uppercase tracking-widest">
                      Your Focus
                    </p>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-2">
                      {learningCourse.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-3 text-lg">
                      Next up: <span className="font-semibold text-indigo-600 dark:text-indigo-400">{learningCourse.nextLesson}</span>
                    </p>
                  </div>
                  <div className="mt-6 md:mt-0 w-full md:w-auto md:min-w-[200px]">
                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                       <span className="font-medium">Progress:</span>
                       <span className="font-bold text-indigo-600 dark:text-indigo-400">
                         {learningCourse.progress}%
                       </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${learningCourse.progress}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="bg-gradient-to-r from-indigo-400 to-indigo-600 h-3 rounded-full"
                      ></motion.div>
                    </div>
                    <button className="mt-5 w-full md:w-auto px-6 py-3 text-base bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/50 hover:bg-indigo-700 transition font-bold tracking-wide">
                      Start Next Lesson &rarr;
                    </button>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* --- Quick Overview Cards (Using StatCard Component - Indigo Themed) --- */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 border-b border-indigo-200 dark:border-gray-700 pb-2">
                Your Progress
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <StatCard 
                  icon={<GraduationCap />} 
                  label="Courses Completed" 
                  value="4" 
                  colorClass="text-green-600 ring-green-600" 
                />
                <StatCard 
                  icon={<BarChart2 />} 
                  label="Learning Hours" 
                  value="180" 
                  colorClass="text-blue-600 ring-blue-600" 
                />
                <StatCard 
                  icon={<MessageSquare />} 
                  label="Unread Messages" 
                  value="3" 
                  colorClass="text-red-600 ring-red-600" 
                />
                <StatCard 
                  icon={<Heart />} 
                  label="Items in Wishlist" 
                  value="9" 
                  colorClass="text-fuchsia-600 ring-fuchsia-600" // Using fuchsia as a complementary accent
                />
              </div>
            </section>

            {/* --- Recommended Courses (Modern Grid - Indigo Themed) --- */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 border-b border-indigo-200 dark:border-gray-700 pb-2">
                Curated Recommendations
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {recommendedCourses.map((course, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 flex flex-col justify-between transition border border-gray-100 dark:border-gray-700"
                    whileHover={{ 
                        scale: 1.03, 
                        boxShadow: isDarkMode ? "0 0 20px rgba(99, 102, 241, 0.4)" : "0 15px 30px -10px rgba(0, 0, 0, 0.15)" 
                    }}
                  >
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        By <span className="font-medium text-gray-700 dark:text-gray-300">{course.instructor}</span>
                      </p>
                      <div className="flex items-center mt-3">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                        <span className="ml-1 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          {course.rating} 
                          <span className="text-gray-400 font-normal"> ({course.students}+ students)</span>
                        </span>
                      </div>
                    </div>
                    <div className="mt-5 flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-4">
                      <span className="text-2xl text-indigo-600 dark:text-indigo-400 font-extrabold">
                        {course.price}
                      </span>
                      <button className="px-5 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold">
                        Enroll Now
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="text-center mt-10">
                <motion.button
                    className="px-8 py-3 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-50 dark:hover:bg-gray-700 transition font-bold text-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                  Browse All 1,200+ Courses &rarr;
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
export default function StudentHome() {
  return (
    <DarkModeProvider>
      <StudentHomeContent />
    </DarkModeProvider>
  );
}