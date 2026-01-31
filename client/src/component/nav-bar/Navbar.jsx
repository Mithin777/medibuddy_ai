// src/component/nav-bar/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-black bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
          Medi-BuddyAi
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-2 text-sm font-medium items-center text-slate-600">
          <li>
            <Link to="/" className="px-4 py-2 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="px-4 py-2 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all">
              About
            </Link>
          </li>

          {isAuthenticated && (
            <>
              <li>
                <Link to="/doctor-profile" className="px-4 py-2 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all">
                  Experts
                </Link>
              </li>
              <li>
                <Link to="/content" className="px-4 py-2 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all">
                  Chat
                </Link>
              </li>
              <li>
                <Link to="/profile" className="px-4 py-2 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all">
                  Profile
                </Link>
              </li>
            </>
          )}

          {!isAuthenticated && (
            <>
              <div className="w-px h-6 bg-slate-200 mx-2"></div>
              <li>
                <Link
                  to="/login"
                  className="px-5 py-2 rounded-full text-slate-600 hover:text-teal-600 hover:bg-slate-50 transition-all font-semibold"
                >
                  Log In
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-teal-600 hover:shadow-lg hover:shadow-teal-500/30 transition-all transform hover:-translate-y-0.5 font-bold"
                >
                  Get Started
                </Link>
              </li>
            </>
          )}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl p-4 space-y-2 animate-slide-up origin-top">
          <Link to="/" className="block px-4 py-3 rounded-xl hover:bg-slate-50 text-slate-600 font-medium" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="/about" className="block px-4 py-3 rounded-xl hover:bg-slate-50 text-slate-600 font-medium" onClick={() => setIsOpen(false)}>
            About
          </Link>

          {isAuthenticated && (
            <>
              <Link to="/doctor-profile" className="block px-4 py-3 rounded-xl hover:bg-slate-50 text-slate-600 font-medium" onClick={() => setIsOpen(false)}>
                Verified Experts
              </Link>
              <Link to="/content" className="block px-4 py-3 rounded-xl hover:bg-slate-50 text-slate-600 font-medium" onClick={() => setIsOpen(false)}>
                Chat Assistant
              </Link>
              <Link to="/profile" className="block px-4 py-3 rounded-xl hover:bg-slate-50 text-slate-600 font-medium" onClick={() => setIsOpen(false)}>
                My Profile
              </Link>
            </>
          )}

          {!isAuthenticated && (
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 mt-2">
              <Link
                to="/login"
                className="block px-4 py-3 rounded-xl text-center border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                onClick={() => setIsOpen(false)}
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="block px-4 py-3 rounded-xl text-center bg-teal-600 text-white font-bold hover:bg-teal-700"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
