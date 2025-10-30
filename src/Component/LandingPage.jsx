import React from "react";

export default function LandingPage({ setCurrentPage }) {
  const FeatureCard = ({ img, title, description, bgColor }) => (
    <div
      className={`p-8 rounded-2xl shadow-lg cursor-pointer group ${bgColor}
      transform transition-all duration-500 ease-out 
      hover:-translate-y-3 hover:scale-105 hover:rotate-[1deg]
      hover:shadow-2xl hover:shadow-blue-500/30`}
    >
      <div className="w-16 h-16 rounded-lg overflow-hidden mb-4 shadow-md">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
        />
      </div>
      <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
        {title}
      </h3>
      <p className="text-slate-700 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );

  return (
    <div
      className="relative min-h-screen text-white bg-cover bg-center"
      style={{
        backgroundImage: "url('./50.jpg')",
        backgroundAttachment: "fixed",
      }}
    >
      {/* === DARK OVERLAY === */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10">
        {/* === NAVBAR === */}
        <nav className="bg-transparent">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="099.png" alt="" className="w-10 h-10 text-blue-500" />
              <span className="text-3xl font-bold text-white">TaskFlow</span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setCurrentPage("login")}
                className="px-6 py-2 text-gray-200 font-semibold hover:text-blue-400 transition-colors border border-blue-500 rounded-lg"
              >
                Login
              </button>
              <button
                onClick={() => setCurrentPage("signup")}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow"
              >
                Sign Up
              </button>
            </div>
          </div>
        </nav>

        {/* === HERO SECTION === */}
        <div className="max-w-6xl mx-auto px-6 py-32 text-center">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight text-white">
            Stay Focused. Stay Organized. <br /> Succeed Every Day.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-10 leading-relaxed">
            TaskFlow helps you plan, manage, and achieve your daily goals.
            Built for doers who want simplicity and control in one place.
          </p>

          <div className="flex justify-center gap-6 mb-16">
            <button
              onClick={() => setCurrentPage("signup")}
              className="bg-blue-600 hover:bg-blue-700 px-10 py-4 rounded-xl text-lg font-semibold transition-all shadow-md"
            >
              Get Started
            </button>
            <button
              onClick={() => setCurrentPage("login")}
              className="border border-blue-500 text-blue-300 hover:bg-blue-600/10 px-10 py-4 rounded-xl text-lg font-semibold transition-all"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* === FEATURES === */}
        <div className="max-w-6xl mx-auto px-6 pb-24 -mt-20 relative z-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Everything You Need to Stay Productive
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <FeatureCard
              img="./l.jpg"
              title="Easy Task Management"
              description="Add, complete, and organize your tasks with a clean, responsive interface designed for focus."
              bgColor="bg-blue-300"
            />
            <FeatureCard
              img="./90.jpg"
              title="Smart Scheduling"
              description="Stay ahead with reminders, recurring tasks, and clear weekly overviews."
              bgColor="bg-blue-100"
            />
            <FeatureCard
              img="./9.png"
              title="Track Your Progress"
              description="See your productivity grow with visual charts and streak insights."
              bgColor="bg-slate-100"
            />
            <FeatureCard
              img="./g.jpg"
              title="Lightning Fast"
              description="Experience real-time updates and seamless performance across all devices."
              bgColor="bg-blue-100"
            />
          </div>
        </div>

        {/* === CALL TO ACTION === */}
        <div className="text-center py-17 bg-slate-900 border-t border-slate-700">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Boost Your Productivity Today
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto">
            Join thousands of people using TaskFlow to organize their lives and
            get things done efficiently.
          </p>
          <button
            onClick={() => setCurrentPage("signup")}
            className="bg-blue-600 hover:bg-blue-700 px-10 py-4 rounded-xl text-lg font-semibold transition-all shadow-md"
          >
            Get Started Free
          </button>
        </div>
      </div>

    
      <footer className="bg-slate-900 border-t-2 border-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-200">
          <p className="text-base">
            © 2025 <span className="font-semibold text-white">TaskFlow</span>. All rights reserved.
            Built to help you stay focused, organized, and achieve more every day.
          </p>
          <p className="text-sm mt-2 text-gray-50">
            Made with ❤️ by the incratech company limited Empowering productivity, one task at a time.
          </p>
        </div>
      </footer>
    </div>
  );
}
