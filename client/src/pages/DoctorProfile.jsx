import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorProfiles() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/doctors");
        setDoctors(res.data);
      } catch (err) {
        console.error("Error fetching doctors:", err);
      }
    };
    fetchDoctors();
  }, []);

  const handleContact = (email) => {
    window.location.href = `mailto:${email}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-blue-50 p-6 overscroll-none">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-black text-slate-800 mb-3 tracking-tight">Verified Medical Experts</h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Connect with certified professionals who can provide trusted guidance and second opinions.
          </p>
        </div>

        {doctors.length === 0 ? (
          <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-3xl border border-dashed border-slate-300">
            <div className="text-6xl mb-4">👨‍⚕️</div>
            <p className="text-slate-500 text-lg font-medium">No verified doctors available yet.</p>
            <p className="text-slate-400 text-sm">Check back shortly as we onboard new experts.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, i) => (
              <div
                key={doctor._id}
                className="glass p-8 rounded-3xl relative group overflow-hidden hover:-translate-y-2 transition-transform duration-300 animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Decorative background circle */}
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-teal-400/10 rounded-full blur-2xl group-hover:bg-teal-400/20 transition-colors"></div>

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold mb-6 shadow-lg shadow-blue-500/20">
                    {doctor.name.charAt(0)}
                  </div>

                  <h2 className="text-2xl font-bold text-slate-800 mb-1">{doctor.name}</h2>
                  <p className="text-teal-600 font-medium text-sm mb-4 bg-teal-50 inline-block px-2 py-1 rounded-md border border-teal-100">
                    {doctor.description ? doctor.description.split(" ")[0] : "Medical Doctor"}
                  </p>

                  <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
                    {doctor.description || "Dedicated medical professional committed to providing accurate health information."}
                  </p>

                  <button
                    onClick={() => handleContact(doctor.email)}
                    className="w-full py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 hover:border-slate-300 hover:shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>📧</span> Contact Expert
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
