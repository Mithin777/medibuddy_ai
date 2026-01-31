// src/pages/About.jsx
import React from "react";

export default function About() {
  return (
    <div className="bg-gradient-to-br from-slate-50 via-teal-50 to-blue-50 text-slate-800 min-h-screen py-16 font-inter animate-fade-in">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 items-center">

        {/* Left Content */}
        <div className="animate-slide-up">
          <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-blue-200">
            Our Mission
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-8 text-slate-900 leading-tight">
            Building Trust in <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-blue-600">Digital Health</span>
          </h2>
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
            <p>
              <strong className="text-slate-800">Medi-BuddyAi</strong> is an intelligent guardian for your health journey. In an era where misinformation spreads rapidly, we stand as a firewall between you and harmful medical advice.
            </p>
            <p className="bg-white/60 p-6 rounded-2xl border border-slate-100 shadow-sm backdrop-blur-sm">
              Our advanced AI continuously scans articles and feeds, cross-referencing claims against gold-standard databases like <span className="font-bold text-teal-600">WHO</span>, <span className="font-bold text-blue-600">CDC</span>, and <span className="font-bold text-indigo-600">PubMed</span> to ensure you only act on verified facts.
            </p>
          </div>

          <div className="mt-10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-8 flex items-center justify-center bg-teal-100 text-teal-600 rounded-lg">🚀</span>
              What We Deliver
            </h3>
            <ul className="grid sm:grid-cols-2 gap-4">
              {[
                "Real-time Fact Checking",
                "Verified Medical Sources",
                "Instant AI Consultations",
                "Smart Health Alerts",
                "Doctor Verification",
                "Data Privacy First"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2.5 text-slate-600 bg-white/50 p-3 rounded-xl border border-slate-100/50 hover:bg-white hover:shadow-md transition-all cursor-default">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-teal-400 to-blue-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition duration-500"></div>
          <img
            src="/image/image.png"
            alt="AI Health Analysis"
            className="relative rounded-3xl shadow-2xl transform transition hover:scale-[1.01] border-4 border-white"
          />
        </div>
      </div>
    </div>
  );
}
