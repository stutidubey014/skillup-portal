import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaUserPlus, FaSignInAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

// ✅ IMPORT THE LOGO
import logo from "../assets/Logo/Logo-Small-Light.png"; 
// NOTE: Ensure this path is correct based on your file structure.

// ✅ Highlight gradient text
const HighlightText = ({ text }) => (
  <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent font-extrabold">
    {text}
  </span>
);

// Reusable CTA button (same as previous ambitious version)
const CTAButton = ({ children, linkto, active = false, className = "", onClick, icon: Icon }) => {
  return (
    <Link
      to={linkto}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full px-5 py-2 font-semibold transition-all duration-300 transform hover:scale-105 ${
        active
          ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/50"
          : "text-indigo-400 hover:text-indigo-300 hover:bg-gray-800"
      } ${className}`}
    >
      {Icon && <Icon className="w-4 h-4 mr-2" />}
      {children}
    </Link>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Courses", link: "/courses" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-xl border-b border-gray-800/70 shadow-2xl shadow-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* 🚀 UPDATED Logo + Text Combination 🚀 */}
          <Link 
            to="/" 
            className="flex items-center text-3xl font-bold tracking-wider hover:scale-105 transition-transform duration-300"
          >
            {/* Logo Image */}
            <img 
              src={logo} 
              alt="SkillUp Logo" 
              className="h-9 w-auto mr-2" // Added mr-2 for spacing
            />
            {/* Text Brand Name */}
            <HighlightText text="SkillUp" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                className={`relative text-lg font-medium transition-all duration-300 group ${
                  location.pathname === item.link
                    ? "text-indigo-400"
                    : "text-gray-300 hover:text-indigo-400"
                }`}
              >
                {item.name}
                <span 
                    className={`absolute bottom-0 left-0 h-0.5 bg-indigo-500 transition-all duration-300 ${
                        location.pathname === item.link
                            ? "w-full -bottom-1"
                            : "w-0 group-hover:w-full -bottom-1"
                    }`}
                />
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons (unchanged) */}
          <div className="hidden md:flex items-center space-x-3">
            <CTAButton 
                linkto="/login"
                icon={FaSignInAlt}
                className="text-base"
            >
              Login
            </CTAButton>
            <CTAButton 
                active={true} 
                linkto="/signup" 
                icon={FaUserPlus}
                className="text-base"
            >
              Sign Up
            </CTAButton>
          </div>

          {/* Mobile Menu Button (unchanged) */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg p-2 transition-colors"
            >
              {isOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (unchanged for brevity) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden pb-4 space-y-1 border-t border-gray-800 px-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                className={`block px-3 py-3 rounded-lg text-lg font-medium transition-all duration-200 ${
                  location.pathname === item.link
                    ? "bg-indigo-600/20 text-indigo-400 border-l-4 border-indigo-500"
                    : "text-gray-300 hover:bg-gray-800 hover:text-indigo-400"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            <div className="pt-4 flex flex-col space-y-3 border-t border-gray-800 mt-2">
                <CTAButton 
                    linkto="/login"
                    icon={FaSignInAlt}
                    className="w-full text-base flex justify-center"
                    onClick={() => setIsOpen(false)}
                >
                    Login
                </CTAButton>
                <CTAButton
                    active={true}
                    linkto="/signup"
                    icon={FaUserPlus}
                    className="w-full text-base flex justify-center"
                    onClick={() => setIsOpen(false)}
                >
                    Sign Up
                </CTAButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;