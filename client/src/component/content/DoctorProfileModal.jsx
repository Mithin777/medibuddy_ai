import React, { useState } from "react";

export default function DoctorProfileModal({ isOpen, onClose, summary, doctorInfo, doctors, onDoctorChange }) {
  const [emailSubject, setEmailSubject] = useState("Health Consultation Request");
  const [emailBody, setEmailBody] = useState("");
  const [selectedDoctorId, setSelectedDoctorId] = useState(0);

  if (!isOpen) return null;

  const handleContact = () => {
    const fullEmailBody = `${emailBody}\n\n--- Chat Summary ---\n${summary}`;
    const mailtoLink = `mailto:${doctorInfo.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(fullEmailBody)}`;
    window.open(mailtoLink);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in font-inter">
      <div className="bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto shadow-2xl relative">

        {/* Header */}
        <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Expert Consultation</h2>
            <p className="text-sm text-slate-500">Connect with a verified medical professional.</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Doctor Selection */}
        {doctors && doctors.length > 0 ? (
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Select Expert
            </label>
            <div className="relative">
              <select
                value={selectedDoctorId}
                onChange={(e) => {
                  const index = parseInt(e.target.value);
                  setSelectedDoctorId(index);
                  if (onDoctorChange && doctors[index]) {
                    onDoctorChange(doctors[index]);
                  }
                }}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none font-medium text-slate-700"
              >
                {doctors.map((doctor, index) => (
                  <option key={doctor._id || index} value={index}>
                    {doctor.name} — {doctor.description ? doctor.description.split(" ")[0] : "Physician"}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
            </div>
          </div>
        ) : (
          <div className="mb-6 p-4 bg-orange-50 border border-orange-100 rounded-xl flex gap-3 text-orange-700 text-sm">
            <span>⚠️</span>
            <p>No verified doctors currently available. Showing demo profile.</p>
          </div>
        )}

        {/* Doctor Information Card */}
        <div className="bg-slate-50 rounded-2xl p-5 mb-8 border border-slate-100">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4 text-white text-2xl font-bold shadow-lg shadow-blue-500/20">
              {doctorInfo.name?.charAt(0) || "D"}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">{doctorInfo.name || "Dr. John Doe"}</h3>
              <p className="text-teal-600 font-medium">{doctorInfo.specialization || "General Physician"}</p>
              <p className="text-xs text-slate-500">{doctorInfo.hospital || "Medical Center"}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-white p-3 rounded-xl border border-slate-100">
              <p className="text-slate-400 text-xs mb-1">Experience</p>
              <p className="font-semibold text-slate-700">{doctorInfo.experience || "10+ Years"}</p>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-100">
              <p className="text-slate-400 text-xs mb-1">Rating</p>
              <p className="font-semibold text-slate-700">⭐ {doctorInfo.rating || "4.8"}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-400 font-bold uppercase mb-2">About</p>
            <p className="text-slate-600 text-sm leading-relaxed">
              {doctorInfo.about || "Experienced physician dedicated to providing accurate medical advice and second opinions."}
            </p>
          </div>
        </div>

        {/* Chat Summary Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Session Summary</h4>
            <span className={`text-[10px] px-2 py-1 rounded-md font-bold uppercase ${summary ? "bg-teal-100 text-teal-700" : "bg-slate-100 text-slate-500"}`}>
              {summary ? "Attached" : "Missing"}
            </span>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm text-slate-600 max-h-32 overflow-y-auto">
            {summary || <span className="italic text-slate-400">No summary generated. Proceeding without context.</span>}
          </div>
        </div>

        {/* Contact Form */}
        <div className="mb-6 space-y-4">
          <div className="bg-blue-50 p-3 rounded-lg text-xs text-blue-700 flex items-start gap-2">
            <span>💡</span>
            <p><strong>Note:</strong> The summary above will be automatically appended to your email.</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Example Subject</label>
            <input
              type="text"
              value={emailSubject}
              onChange={(e) => setEmailSubject(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Your Message</label>
            <textarea
              value={emailBody}
              onChange={(e) => setEmailBody(e.target.value)}
              rows="3"
              placeholder="Describe your symptoms or query..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-700 resize-none"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 py-3.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleContact}
            className="flex-[2] py-3.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Contact Expert Now
          </button>
        </div>
      </div>
    </div>
  );
}
