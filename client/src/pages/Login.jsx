import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);

      // Save token & user details
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Call AuthContext login
      login(res.data.user, res.data.token);

      // Doctor account but pending verification
      if (res.data.user.isDoctor && res.data.user.doctorVerified === false) {
        setMessage("Your doctor account is pending verification by admin.");
        return;
      }

      setMessage("Login successful!");
      navigate("/content");

    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 p-4 animate-fade-in">
      <div className="glass rounded-3xl max-w-md w-full p-8 md:p-10 relative overflow-hidden">

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-x-10 -translate-y-10"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-teal-400/20 rounded-full blur-2xl translate-x-10 translate-y-10"></div>

        <div className="text-center mb-8 relative z-10">
          <div className="w-20 h-20 mx-auto bg-white rounded-2xl shadow-lg flex items-center justify-center mb-4 transform rotate-3 hover:rotate-0 transition-all duration-300">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
              alt="Health Logo"
              className="w-12 h-12"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Welcome Back</h1>
          <p className="text-gray-600 mt-2">Sign in to your health companion</p>
        </div>

        {message && (
          <div
            className={`p-3 rounded-lg text-sm font-medium text-center mb-6 animate-fade-in ${message.includes("successful")
                ? "bg-green-100 text-green-700 border border-green-200"
                : "bg-red-100 text-red-700 border border-red-200"
              }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1 ml-1">Email</label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-5 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1 ml-1">Password</label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-5 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-teal-600 to-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Sign In
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600 relative z-10">
          New to Medi-BuddyAi?{" "}
          <a href="/signup" className="text-blue-600 font-bold hover:underline">
            Create an account
          </a>
        </p>
      </div>
    </div>
  );
}
