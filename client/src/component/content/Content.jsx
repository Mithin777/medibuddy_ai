import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import DoctorProfileModal from "./DoctorProfileModal";

export default function Content() {
  const { user, token, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const chatEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi! I’m Health AI. Ask me anything about health and I’ll help you."
    }
  ]);

  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [summary, setSummary] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);

  const [doctorInfo, setDoctorInfo] = useState({
    name: "Dr. Sarah Johnson",
    specialization: "General Physician",
    hospital: "Medical Center",
    experience: "10+ years",
    languages: "English",
    fee: "$80",
    rating: "4.5",
    about: "Experienced physician committed to providing quality healthcare.",
    email: ""
  });

  const [doctors, setDoctors] = useState([]);

  /* ---------------- AUTH CHECK ---------------- */
  useEffect(() => {
    if (!isAuthenticated || !token) {
      navigate("/login");
      return;
    }
    setIsLoading(false);
  }, [isAuthenticated, token, navigate]);

  /* ---------------- LOAD HISTORY & DOCTORS ---------------- */
  useEffect(() => {
    if (!token) return;

    const fetchData = async () => {
      try {
        const chatRes = await axios.get("http://localhost:5000/api/chats", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setChatHistory(chatRes.data || []);

        const doctorRes = await axios.get("http://localhost:5000/api/doctors");
        setDoctors(doctorRes.data || []);

        if (doctorRes.data?.length) {
          const d = doctorRes.data[0];
          setDoctorInfo({
            name: d.name || "Dr. Unknown",
            specialization: d.description || "General Physician",
            hospital: "Medical Center",
            experience: "10+ years",
            languages: "English",
            fee: "$80",
            rating: "4.5",
            about: d.description || "",
            email: d.email || ""
          });
        }
      } catch (err) {
        if (err.response?.status === 401) navigate("/login");
      }
    };

    fetchData();
  }, [token, navigate]);

  /* ---------------- SEND MESSAGE ---------------- */
  const handleSend = async () => {
    if (!query.trim()) return;

    const userMessage = query;
    setMessages(prev => [...prev, { sender: "user", text: userMessage }]);
    setQuery("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/ask",
        { question: userMessage },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const answer =
        typeof res.data?.answer === "string"
          ? res.data.answer
          : "No answer provided.";

      const sources = Array.isArray(res.data?.sources)
        ? res.data.sources
        : [];

      const classification =
        typeof res.data?.classification === "string"
          ? res.data.classification
          : "Not classified";

      const formatted =
        `**Answer:**\n${answer}\n\n` +
        (sources.length
          ? `**Sources:**\n${sources
            .map((s, i) => `${i + 1}. [${s}](${s})`)
            .join("\n")}\n\n`
          : "") +
        `**Classification:** ${classification}`;

      setMessages(prev => [...prev, { sender: "ai", text: formatted }]);

      setChatHistory(prev => [
        {
          userMessage,
          aiMessage: answer,
          sources,
          classification
        },
        ...prev
      ]);
    } catch (err) {
      console.error("Chat Error:", err);
      const errorMessage =
        err.response?.data?.error || err.message || "Failed to get response.";
      setMessages(prev => [
        ...prev,
        { sender: "ai", text: `⚠️ Error: ${errorMessage}` }
      ]);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- SUMMARY ---------------- */
  const handleSummarize = async () => {
    try {
      setSummaryLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/chats/summary",
        { limit: 20 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSummary(res.data?.summary || "No summary available.");
      setIsModalOpen(true);
    } catch {
      alert("Failed to generate summary");
    } finally {
      setSummaryLoading(false);
    }
  };

  /* ---------------- OPEN OLD CHAT ---------------- */
  const openChatFromHistory = chat => {
    const formatted =
      `**Answer:**\n${chat.aiMessage}\n\n` +
      (chat.sources?.length
        ? `**Sources:**\n${chat.sources
          .map((s, i) => `${i + 1}. [${s}](${s})`)
          .join("\n")}\n\n`
        : "") +
      `**Classification:** ${chat.classification || "Not classified"}`;

    setMessages([
      { sender: "user", text: chat.userMessage },
      { sender: "ai", text: formatted }
    ]);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ---------------- LOADING SCREEN ---------------- */
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  /* ---------------- UI ---------------- */
  return (
    <div className="flex h-screen bg-slate-50 overscroll-none overflow-hidden font-inter">

      {/* LEFT SIDEBAR (Glass Style) */}
      <div className="w-80 bg-white border-r border-slate-200 hidden md:flex flex-col shadow-sm relative z-20">
        <div className="p-6 border-b border-slate-100 bg-white/50 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-teal-500/30">
              MB
            </div>
            <div>
              <h2 className="font-bold text-slate-800">Medi-BuddyAi</h2>
              <p className="text-xs text-slate-500 font-medium">Smart Health Assistant</p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-xl text-xs font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Logged in as {user?.name || "User"}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 ml-2">Recent Chats</h3>
          {chatHistory.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-10 italic">No history yet.</p>
          ) : (
            chatHistory.map((chat, i) => (
              <div
                key={i}
                onClick={() => openChatFromHistory(chat)}
                className="group p-3.5 rounded-xl cursor-pointer hover:bg-slate-100 transition-all duration-200 border border-transparent hover:border-slate-200"
              >
                <p className="font-semibold text-sm text-slate-700 truncate">{chat.userMessage}</p>
                <p className="text-xs text-slate-500 truncate mt-1 group-hover:text-blue-600 transition-colors">
                  {chat.aiMessage}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* RIGHT MAIN CHAT */}
      <div className="flex-1 flex flex-col relative h-full">

        {/* Header (Mobile only basically or general status) */}
        <div className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 md:hidden sticky top-0 z-30">
          <h2 className="font-bold text-teal-700">Medi-BuddyAi</h2>
          <button className="text-sm text-slate-500">Menu</button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 scroll-smooth">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex animate-message ${m.sender === "user" ? "justify-end" : "justify-start"
                }`}
            >
              {/* Avatar for AI */}
              {m.sender === "ai" && (
                <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-lg mr-3 mt-1 flex-shrink-0 border border-teal-200">
                  🤖
                </div>
              )}

              <div
                className={`max-w-2xl px-6 py-4 rounded-2xl shadow-sm text-sm leading-relaxed ${m.sender === "user"
                    ? "bg-gradient-to-br from-teal-600 to-blue-600 text-white rounded-tr-none shadow-blue-500/20"
                    : "bg-white text-slate-700 border border-slate-100 rounded-tl-none"
                  }`}
              >
                <div className={`prose ${m.sender === "user" ? "prose-invert" : "prose-slate"} max-w-none`}>
                  <ReactMarkdown>{m.text}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start animate-fade-in">
              <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-lg mr-3 mt-1 border border-teal-200">🤖</div>
              <div className="bg-white px-5 py-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-1.5 h-14">
                <div className="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-slate-50/50">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 p-2 flex gap-2 items-center">
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Ask anything about health..."
              className="flex-1 p-3.5 bg-transparent outline-none text-slate-700 placeholder:text-slate-400"
            />

            <button
              onClick={handleSummarize}
              disabled={summaryLoading}
              title="Summarize Chat"
              className="p-3 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"
            >
              {summaryLoading ? (
                <span className="animate-spin text-lg">↻</span>
              ) : (
                <span className="text-lg">📋</span>
              )}
            </button>

            <button
              onClick={handleSend}
              disabled={!query.trim() || loading}
              className={`px-6 py-3 rounded-xl font-bold text-white transition-all duration-300 shadow-lg ${!query.trim() ? 'bg-slate-300 shadow-none cursor-not-allowed' : 'bg-gradient-to-r from-teal-500 to-blue-600 shadow-blue-500/30 hover:shadow-blue-500/40 hover:scale-105 active:scale-95'}`}
            >
              Send
            </button>
          </div>
          <p className="text-center text-xs text-slate-400 mt-3">
            AI can make mistakes. Please verify important medical information.
          </p>
        </div>
      </div>

      {/* MODAL */}
      <DoctorProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        summary={summary}
        doctorInfo={doctorInfo}
        doctors={doctors}
        onDoctorChange={d =>
          setDoctorInfo({
            name: d.name,
            specialization: d.description,
            hospital: "Medical Center",
            experience: "10+ years",
            languages: "English",
            fee: "$80",
            rating: "4.5",
            about: d.description,
            email: d.email
          })
        }
      />
    </div>
  );
}
