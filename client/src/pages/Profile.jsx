// src/component/profile/ProfilePage.jsx
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

// Helper to create initials from name
function generateAvatar(name) {
  if (!name) return "";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export default function Profile() {
  const { logout } = useAuth();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await axios.get("http://localhost:5000/api/profile/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch user data:", err);
        // Handle error by redirecting or showing message, and stop loading
        localStorage.removeItem("token");
        // We can't easily redirect here without useNavigate, but we can set user to false/null to stop loop if we handle it in UI
        // For now, let's just ensure we don't break.
        // Ideally we should redirect to login.
        window.location.href = "/login";
      }
    };
    fetchUser();
  }, []);

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-teal-50 to-blue-50 p-4 animate-fade-in">
      <div className="glass max-w-sm w-full p-8 rounded-3xl text-center relative overflow-hidden">

        {/* Glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-teal-400/20 rounded-full blur-3xl -z-10"></div>

        <div
          className="mx-auto mb-6 flex items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-teal-500 to-blue-600 text-white text-4xl font-bold shadow-xl shadow-blue-500/30 border-4 border-white transform hover:scale-105 transition-transform duration-300"
          title={user.name}
        >
          {generateAvatar(user.name)}
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mb-1">{user.name}</h2>
        <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold mb-6 border border-blue-100">
          {user.isDoctor ? "Medical Practitioner" : "Standard User"}
        </div>

        <div className="bg-slate-50 rounded-xl p-4 mb-8 border border-slate-100 text-left">
          <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Email Address</p>
          <p className="text-slate-700 font-medium break-all">{user.email}</p>
        </div>

        <button
          onClick={logout}
          className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 hover:text-red-700 transition-all duration-200"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
