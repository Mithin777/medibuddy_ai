import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [isDoctor, setIsDoctor] = useState(false);
  const [isDoctorConfirmed, setIsDoctorConfirmed] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isDoctor && !isDoctorConfirmed) {
      alert("Please confirm that you are a licensed doctor before signing up.");
      return;
    }

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.password.value,
      isDoctor,
      phoneNumber: isDoctor ? phoneNumber : undefined,
      description: isDoctor ? description : undefined,
    };

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", formData);
      alert(res.data.message);

      // Auto-login for normal users
      if (!isDoctor) {
        login();
        navigate("/content");
      } else {
        navigate("/login"); // Doctors log in after verification
      }
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 p-4 animate-fade-in">
      <div className="glass rounded-3xl max-w-lg w-full p-8 md:p-10 relative overflow-hidden">

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-x-10 -translate-y-10"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-teal-400/20 rounded-full blur-2xl translate-x-10 translate-y-10"></div>

        <div className="text-center mb-6 relative z-10">
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Create Account</h1>
          <p className="text-gray-600 mt-2">Join Medi-BuddyAi today</p>
        </div>

        {/* Toggle Buttons */}
        <div className="flex justify-center gap-4 mb-6 relative z-10 bg-white/30 p-1.5 rounded-xl backdrop-blur-sm">
          <button
            type="button"
            className={`flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${!isDoctor
                ? "bg-white text-blue-600 shadow-md transform scale-105"
                : "text-gray-600 hover:bg-white/50"
              }`}
            onClick={() => {
              setIsDoctor(false);
              setIsDoctorConfirmed(false);
            }}
          >
            User
          </button>
          <button
            type="button"
            className={`flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${isDoctor
                ? "bg-white text-blue-600 shadow-md transform scale-105"
                : "text-gray-600 hover:bg-white/50"
              }`}
            onClick={() => setIsDoctor(true)}
          >
            Doctor
          </button>
        </div>

        <form className="space-y-4 relative z-10" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1 ml-1">Full Name</label>
            <input
              name="name"
              type="text"
              placeholder="Enter your full name"
              className="w-full px-5 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1 ml-1">Email</label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              className="w-full px-5 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          {isDoctor && (
            <div className="animate-fade-in space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1 ml-1">Phone Number</label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter your phone number"
                  className="w-full px-5 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all outline-none"
                  required={isDoctor}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1 ml-1">Specialization / Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Cardiologist"
                  className="w-full px-5 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all outline-none"
                  required={isDoctor}
                />
              </div>

              {/* Doctor Confirmation */}
              <div className="flex items-start gap-3 p-3 bg-yellow-50/50 rounded-xl border border-yellow-200/50">
                <input
                  type="checkbox"
                  id="doctorConfirm"
                  checked={isDoctorConfirmed}
                  onChange={(e) => setIsDoctorConfirmed(e.target.checked)}
                  className="w-5 h-5 mt-0.5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                />
                <label htmlFor="doctorConfirm" className="text-gray-600 text-xs leading-relaxed">
                  I confirm that I am a licensed medical practitioner. My account will be reviewed by an admin before activation.
                </label>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1 ml-1">Password</label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              className="w-full px-5 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-teal-600 to-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            {isDoctor ? "Request Doctor Account" : "Create Account"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600 relative z-10">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 font-bold hover:underline">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}
