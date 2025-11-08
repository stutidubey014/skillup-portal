import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import Banner from "../assets/Images/banner.mp4"; // Ensure this path is correct

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    accountType: "Student",
    contactNumber: "",
    otp: "",
  });
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendOtp = async () => {
    if (!formData.email) {
      setMessage("Please enter a valid email address first.");
      return;
    }
    try {
      setLoading(true);
      const res = await api.post("/auth/sendotp", { email: formData.email });
      if (res.data.success) {
        setOtpSent(true);
        setMessage("Verification code sent to your email. Check your inbox.");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Error sending verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords must match.");
      return;
    }
    try {
      setLoading(true);
      const res = await api.post("/auth/signup", formData);
      if (res.data.success) {
        setMessage("Registration successful! Redirecting to login...");
        // Use a slight delay for the user to read the success message
        setTimeout(() => navigate("/login"), 1500); 
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center bg-gray-900 text-gray-100">
      
      {/* ================= VIDEO BANNER (Elevated Look) ================= */}
      <div className="lg:w-1/2 w-full flex justify-center items-center p-8">
        <div className="relative w-full h-96 lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
          <video
            src={Banner}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-80" // Slightly reduced opacity for a professional, non-distracting look
          />
          {/* Subtle Overlay and Refined Text */}
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-8">
            <h1 className="text-4xl lg:text-6xl font-extrabold text-white text-center tracking-tight drop-shadow-lg">
              Unlock Your Potential
            </h1>
            <p className="mt-4 text-xl lg:text-2xl text-yellow-400 font-medium text-center max-w-lg">
              Join <span className="text-sky-400">SkillUp</span>, the platform for modern learning and mastery.
            </p>
          </div>
        </div>
      </div>

      {/* ================= SIGNUP FORM (Professional Card) ================= */}
      <div className="lg:w-[450px] w-full p-8 md:p-10 bg-gray-800 rounded-2xl shadow-2xl m-6 border border-gray-700">
        <h2 className="text-4xl font-extrabold mb-2 text-center text-white">Get Started</h2>
        <p className="text-center text-gray-400 mb-8">Create your free account in just a few steps.</p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Name Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              className="p-3 rounded-xl border border-gray-700 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition placeholder-gray-500"
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              className="p-3 rounded-xl border border-gray-700 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition placeholder-gray-500"
              onChange={handleChange}
              required
            />
          </div>

          {/* Email and Contact */}
          <input
            type="email"
            name="email"
            placeholder="Work Email"
            className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition placeholder-gray-500"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="contactNumber"
            placeholder="Contact Number (Optional)"
            className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition placeholder-gray-500"
            onChange={handleChange}
          />

          {/* Password Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="p-3 rounded-xl border border-gray-700 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition placeholder-gray-500"
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              className="p-3 rounded-xl border border-gray-700 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition placeholder-gray-500"
              onChange={handleChange}
              required
            />
          </div>

          {/* Account Type Select */}
          <select
            name="accountType"
            className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition text-gray-300"
            onChange={handleChange}
            value={formData.accountType}
          >
            <option value="Student" className="bg-gray-800">I am a Student</option>
            <option value="Instructor" className="bg-gray-800">I am an Instructor</option>
          </select>

          {/* OTP Field - Conditional */}
          {otpSent && (
            <input
              type="text"
              name="otp"
              placeholder="Enter Verification Code"
              className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-500 transition placeholder-gray-500"
              onChange={handleChange}
              required
            />
          )}

          {/* Action Buttons */}
          {!otpSent ? (
            <button
              type="button"
              onClick={sendOtp}
              disabled={loading}
              className="w-full p-3 rounded-xl bg-sky-500 text-white font-semibold text-lg hover:bg-sky-600 transition duration-300 shadow-lg shadow-sky-500/30 disabled:bg-sky-700 disabled:shadow-none"
            >
              {loading ? "Sending Code..." : "Send Verification Code"}
            </button>
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="w-full p-3 rounded-xl bg-green-500 text-white font-semibold text-lg hover:bg-green-600 transition duration-300 shadow-lg shadow-green-500/30 disabled:bg-green-700 disabled:shadow-none"
            >
              {loading ? "Registering..." : "Complete Registration"}
            </button>
          )}

          {/* Message Area */}
          {message && (
            <p className={`mt-3 text-sm text-center font-medium ${
              message.includes("successful") ? "text-green-400" : "text-red-400"
            }`}>
              {message}
            </p>
          )}

          <p className="text-center text-gray-500 text-sm pt-2">
            Already have an account? <span onClick={() => navigate("/login")} className="text-sky-400 hover:text-sky-300 cursor-pointer font-medium transition">Log in here.</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;