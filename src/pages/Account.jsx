import { useEffect, useState } from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import Sidebar from "../components/Sidebar";

export default function Account() {
  const [user, setUser] = useState({
    name: "",
    email: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 font-poppins flex">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
        * { font-family: 'Poppins', sans-serif; }
      `}</style>

      {/* SIDEBAR */}
      <div className="hidden lg:block lg:fixed lg:inset-y-0 lg:left-0">
        <Sidebar />
      </div>
      <div className="lg:hidden">
        <Sidebar />
      </div>

      {/* MAIN (CENTER) */}
      <main className="flex-1 flex items-center justify-center p-4 lg:ml-64">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            {/* HEADER BIRU */}
            <div className="h-28 bg-gradient-to-r from-[#1057C1] to-[#4f8df5] flex items-center px-6">
              <h1 className="text-white text-xl font-semibold">Account</h1>
            </div>

            {/* FORM */}
            <div className="p-6 space-y-5">
              {/* NAME */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User
                    className="absolute left-3 top-3 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    value={user.name || "Tidak ada nama"}
                    readOnly
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-100"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-3 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    value={user.email || "Tidak ada email"}
                    readOnly
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-100"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-3 text-gray-400"
                    size={20}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={showPassword ? "Tidak bisa ditampilkan" : "••••••••"}
                    readOnly
                    className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 bg-gray-100"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
