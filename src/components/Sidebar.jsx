import { useState } from "react";
import { LayoutGrid, List, User, LogOut, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
        * { font-family: 'Poppins', sans-serif; }
      `}</style>

      {/* HAMBURGER */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-[#1057C1] text-white p-2 rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* SIDEBAR */}
      <aside
        className={`
    fixed inset-y-0 left-0 z-40
    w-64 h-screen bg-[#1057C1] flex flex-col
    transform transition-transform duration-300 ease-in-out
    ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
  `}
      >
        <div className="absolute right-0 top-0 w-[2px] h-full bg-white/30 hidden lg:block"></div>

        <div className=" pt-3 flex justify-center">
          <img
            src="/learnify FFFFFF.png"
            alt="Learnify"
            className="w-40 h-auto object-contain"
          />
        </div>

        <nav className="px-4 flex flex-col gap-4 ">
          <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${
              isActive("/dashboard")
                ? "bg-white/20 text-white"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <LayoutGrid size={22} />
            <span className="font-medium text-base">Dashboard</span>
          </Link>

          <Link
            to="/courses"
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${
              isActive("/courses")
                ? "bg-white/20 text-white"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <List size={22} />
            <span className="font-medium text-base">Courses</span>
          </Link>

          <Link
            to="/account"
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${
              isActive("/account")
                ? "bg-white/20 text-white"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <User size={22} />
            <span className="font-medium text-base">Account</span>
          </Link>

          <Link to="/" onClick={() => setIsOpen(false)}>
            <button
              onClick={() => {
                handleLogout();
                setIsOpen(false);
              }}
              className="flex items-center gap-4 px-5 py-4 rounded-xl text-white/80 font-medium hover:bg-white/10 hover:text-white transition-all w-full"
            >
              <LogOut size={20} />
              <span className="text-base">Logout</span>
            </button>
          </Link>
        </nav>
      </aside>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        ></div>
      )}
    </>
  );
}
