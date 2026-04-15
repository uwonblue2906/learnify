import Footer from "../components/Footer";
import NavbarComp from "../components/NavbarComp";
import { BookOpen, GraduationCap, Monitor } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        * { font-family: 'Poppins', sans-serif; }
        
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>

      <NavbarComp />

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-[#1057C1] via-[#1e63d6] to-[#4f8df5] min-h-[600px] md:min-h-[650px] flex flex-col md:flex-row items-center justify-between px-6 md:px-8 md:px-16 py-10 md:py-14 relative overflow-hidden pb-26 md:pb-24">
        {/* Grid bg*/}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        ></div>

        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16 lg:gap-24 z-10 max-w-7xl mx-auto">
          {/* LEFT */}
          <div className="max-w-xl text-center md:text-left w-full md:w-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 md:mb-6">
              Learn More Easily <br className="hidden sm:block" /> With{" "}
              <br className="hidden sm:block" /> Learnify
            </h1>
            <p className="text-white/80 mb-6 md:mb-8 text-sm sm:text-base lg:text-lg px-4 md:px-0 max-w-md mx-auto md:mx-0">
              The best online learning platform to improve your skills and
              career with experienced mentors
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <Link to="/dashboard">
                <button className="bg-white text-[#1057C1] font-semibold px-8 py-3 rounded-full hover:bg-[#c2d6f4] transition w-full sm:w-auto">
                  Start Learning
                </button>
              </Link>

              <button className="border-2 border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition w-full sm:w-auto">
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-4 md:gap-5 w-full md:w-auto min-w-0 md:min-w-[340px] lg:min-w-[400px] mt-6 md:mt-0">
            <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-5 md:px-7 py-4 md:py-5 flex items-center gap-4 md:gap-5">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/20 flex items-center justify-center">
                <BookOpen className="text-white" size={24} />
              </div>
              <div>
                <p className="text-white/70 text-sm md:text-base">
                  Available Materials
                </p>
                <p className="text-white font-bold text-lg md:text-xl">
                  Interactive Topics
                </p>
              </div>
            </div>

            <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-5 md:px-7 py-4 md:py-5 flex items-center gap-4 md:gap-5">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/20 flex items-center justify-center">
                <Monitor className="text-white" size={24} />
              </div>
              <div>
                <p className="text-white/70 text-sm md:text-base">
                  Easy to Use
                </p>
                <p className="text-white font-bold text-lg md:text-xl">
                  Simple Interface
                </p>
              </div>
            </div>

            <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-5 md:px-7 py-4 md:py-5 flex items-center gap-4 md:gap-5">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/20 flex items-center justify-center">
                <GraduationCap className="text-white" size={24} />
              </div>
              <div>
                <p className="text-white/70 text-sm md:text-base">
                  Learning Progress
                </p>
                <p className="text-white font-bold text-lg md:text-xl">
                  Track Easily
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* WAVE DIVIDER - BOTTOM */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            className="relative block w-full h-[80px]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.11,140.83,94.17,321.39,56.44Z"
              fill="#ffffff"
            ></path>
          </svg>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 px-4 sm:px-6 md:px-10 bg-white text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0a2f6b] mb-3">
          Featured Features
        </h2>
        <p className="text-gray-500 max-w-lg mx-auto mb-8 md:mb-12 text-sm sm:text-base px-4">
          Enjoy various learning features designed to help you grow faster.
        </p>

        {/* CARD FEATURES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
          {/* 01 */}
          <div className="border border-gray-100 rounded-xl p-5 md:p-6 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#c2d6f4] flex items-center justify-center">
                <div className="w-5 h-5 bg-[#1057C1] rounded"></div>
              </div>
              <span className="text-3xl font-bold text-gray-300">01</span>
            </div>
            <h3 className="text-lg font-semibold text-[#0a2f6b] mb-2">
              Learn Anytime
            </h3>
            <p className="text-gray-500 text-sm">
              Access learning materials anytime and anywhere easily.
            </p>
          </div>

          {/* 02 */}
          <div className="border border-gray-100 rounded-xl p-5 md:p-6 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#c2d6f4] flex items-center justify-center">
                <div className="w-5 h-5 bg-[#1057C1] rounded"></div>
              </div>
              <span className="text-3xl font-bold text-gray-300">02</span>
            </div>
            <h3 className="text-lg font-semibold text-[#0a2f6b] mb-2">
              User Friendly Display
            </h3>
            <p className="text-gray-500 text-sm">
              Simple and easy-to-use design for all users.
            </p>
          </div>

          {/* 03 */}
          <div className="border border-gray-100 rounded-xl p-5 md:p-6 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#c2d6f4] flex items-center justify-center">
                <div className="w-5 h-5 bg-[#1057C1] rounded"></div>
              </div>
              <span className="text-3xl font-bold text-gray-300">03</span>
            </div>
            <h3 className="text-lg font-semibold text-[#0a2f6b] mb-2">
              Learning Progress
            </h3>
            <p className="text-gray-500 text-sm">
              Track your learning progress easily over time.
            </p>
          </div>
        </div>
      </section>

      {/* WHY LEARNIFY */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-6 bg-gradient-to-br from-slate-50 via-blue-50 to-white text-center overflow-hidden relative">
        <div className="absolute top-0 left-0 w-64 md:w-96 h-64 md:h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-10 md:left-20 w-64 md:w-96 h-64 md:h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 bg-blue-100 text-blue-700 text-xs md:text-sm font-medium rounded-full mb-3 md:mb-4">
            Our Advantages
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a2f6b] mb-3 md:mb-4">
            Why Choose <span className="text-[#1057C1]">Learnify</span>?
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 md:mb-16 px-4">
            A learning platform specifically designed to maximize your potential
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 px-2 sm:px-0">
            {[
              {
                icon: BookOpen,
                color: "text-[#1057C1]",
                bg: "bg-[#c2d6f4]",
                title: "Structured Materials",
                desc: "Curriculum from basic to advanced levels designed systematically",
              },
              {
                icon: GraduationCap,
                color: "text-purple-600",
                bg: "bg-purple-100",
                title: "Quick Access",
                desc: "Find the materials you need quickly and practically",
              },
              {
                icon: Monitor,
                color: "text-emerald-600",
                bg: "bg-green-100",
                title: "Multi Device Access",
                desc: "Learn from mobile or laptop with automatic synchronization",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              >
                <div
                  className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl ${item.bg} flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-all duration-300`}
                >
                  <item.icon size={24} className={item.color} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-[#0a2f6b] mb-2 md:mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
