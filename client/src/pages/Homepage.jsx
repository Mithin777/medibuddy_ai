import { Link } from "react-router-dom";



export default function HomePage() {
  return (
    <div className="bg-gradient-to-br from-slate-50 via-teal-50 to-blue-50 min-h-screen flex flex-col font-inter overscroll-none selection:bg-teal-200">

      {/* Navbar (Placeholder/Transparent) */}
      {/* Navbar handled globally in App.js */}

      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between flex-1 px-6 lg:px-20 py-24 relative overflow-hidden">

        {/* Decorative Blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 -z-10"></div>

        {/* Text */}
        <div className="max-w-2xl text-center lg:text-left animate-fade-in relative z-10">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/60 border border-teal-100/50 text-teal-600 text-sm font-semibold mb-6 shadow-sm backdrop-blur-sm">
            ✨ Trusted Medical AI Assistant
          </div>
          <h2 className="text-5xl lg:text-6xl font-black text-slate-800 leading-[1.15] mb-6 tracking-tight">
            Your Partner for <br />
            <span className="bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent">Trusted Health Info</span>
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
            Medi-BuddyAi identifies misleading health claims, provides verified alternatives from WHO & CDC, and gives you instant, accurate answers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              to="/signup"
              className="px-8 py-4 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Check a Fact Now
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg shadow-md hover:shadow-lg hover:border-slate-300 hover:bg-slate-50 transition-all duration-200"
            >
              Log In
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="mt-16 lg:mt-0 relative z-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            <img
              src="/image/image.png"
              alt="Health AI Interface"
              className="relative rounded-2xl shadow-2xl border-4 border-white transform transition duration-500 hover:scale-[1.01]"
            />
          </div>
        </div>
      </section>

      {/* Why harmful section */}
      <section className="bg-white/60 backdrop-blur-lg border-t border-slate-200 py-24 px-6 lg:px-20 relative">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl lg:text-4xl font-bold text-center text-slate-800 mb-16 tracking-tight">
            Why Health Misinformation Matters
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Delays Treatment", desc: "False advice disrupts proper care paths.", icon: "🚑", color: "bg-red-50 text-red-600" },
              { title: "Spreads Panic", desc: "Unverified news causes unnecessary anxiety.", icon: "😰", color: "bg-orange-50 text-orange-600" },
              { title: "Public Health Risk", desc: "Misinfo can lead to harmful community trends.", icon: "📉", color: "bg-purple-50 text-purple-600" }
            ].map((item, i) => (
              <div key={i} className="glass p-8 rounded-3xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-default group">
                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h4>
                <p className="text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-8 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} Medi-BuddyAi. Building trust in specific healthcare.</p>
      </footer>
    </div>
  );
}
