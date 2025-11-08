import React, { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
// Assuming you have a logo or asset to display for a professional touch
// import Logo from "../assets/Images/logo.svg"; 

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState("Student");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true);
      const res = await api.post("/auth/login", {
        email,
        password,
        accountType,
      });

      if (res.data.success) {
        const user = res.data.user;

        // Check if selected account type matches the user account type
        if (user.accountType !== accountType) {
          setMessage(`This account is registered as a ${user.accountType}, not ${accountType}. Please select the correct account type.`);
          return; // Stop navigation
        }

        setMessage("Login successful!");
        
        // Use a slight delay for the user to read the success message
        setTimeout(() => {
          if (user.accountType === "Student") {
            navigate("/student/home");
          } else if (user.accountType === "Instructor") {
            navigate("/instructor/home");
          } else {
            navigate("/");
          }
        }, 1000); // 1 second delay
        
      } else {
        setMessage(res.data.message || "Login failed");
      }
    } catch (err) {
      console.error(err.response);
      setMessage(err.response?.data?.message || "Invalid credentials or server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      
      <div className="w-full max-w-lg p-10 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 m-4">
        
        {/* === Logo/Title Section === */}
        <div className="text-center mb-8">
          {/* You could place a professional SVG logo here */}
          {/* <img src={Logo} alt="SkillUp Logo" className="w-12 h-12 mx-auto mb-4" /> */}
          <h2 className="text-4xl font-extrabold text-white">Welcome Back</h2>
          <p className="text-gray-400 mt-2">Sign in to access your dashboard.</p>
        </div>

        <form className="space-y-6" onSubmit={handleLogin}>
          
          {/* === Email Input === */}
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition duration-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* === Password Input === */}
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition duration-300"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* === Account Type Selector === */}
          <select
            value={accountType}
            onChange={(e) => setAccountType(e.target.value)}
            className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500 transition duration-300"
          >
            <option value="Student" className="bg-gray-800">Log in as Student</option>
            <option value="Instructor" className="bg-gray-800">Log in as Instructor</option>
          </select>
          
          {/* === Forgot Password Link === */}
          <div className="text-right text-sm">
             <span 
                className="text-sky-400 hover:text-sky-300 cursor-pointer transition duration-200"
                onClick={() => navigate("/forgot-password")} // Assuming a route exists
             >
                Forgot Password?
             </span>
          </div>

          {/* === Submit Button (Professional CTA) === */}
          <button
            type="submit"
            className="w-full p-3 rounded-xl bg-sky-500 text-white font-bold text-lg hover:bg-sky-600 transition duration-300 shadow-lg shadow-sky-500/40 disabled:bg-sky-700 disabled:shadow-none"
            disabled={loading}
          >
            {loading ? "AUTHENTICATING..." : "LOG IN"}
          </button>

          {/* === Message Area === */}
          {message && (
            <p className={`mt-4 text-center text-sm font-medium ${
              message.includes("successful") ? "text-green-400" : "text-red-400"
            }`}>
              {message}
            </p>
          )}

          {/* === Signup Link === */}
          <p className="text-center text-gray-500 text-sm pt-2">
            Don't have an account? <span onClick={() => navigate("/signup")} className="text-yellow-400 hover:text-yellow-300 cursor-pointer font-medium transition">Sign Up Now.</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;