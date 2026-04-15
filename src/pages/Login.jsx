import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import api from "../api/axios";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1057C1]/10 to-[#4f8df5]/10 p-4">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
        * { font-family: 'Poppins', sans-serif; }
      `}</style>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-[#0a2f6b]">Login</h2>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();

            try {
              const res = await api.post("/login", {
                email,
                password,
              });

              console.log("LOGIN:", res.data);

              // 🔥 SIMPAN USER (INI YANG KURANG)
              localStorage.setItem(
                "user",
                JSON.stringify(res.data.user || res.data),
              );

              // TOKEN
              if (res.data.token) {
                localStorage.setItem("token", res.data.token);
              }

              alert("Login successful!");
              navigate("/dashboard");
            } catch (err) {
              console.error(err.response?.data);
              alert("Invalid email or password!");
            }
          }}
          className="space-y-5"
        >
          {/* EMAIL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#1057C1] focus:ring-2 focus:ring-[#1057C1]/20 outline-none transition"
                required
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 focus:border-[#1057C1] focus:ring-2 focus:ring-[#1057C1]/20 outline-none transition"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* FORGOT PASSWORD */}
          <div className="flex justify-end">
            <Link to="#" className="text-sm text-[#1057C1] hover:underline">
              Forgot password?
            </Link>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full bg-[#1057C1] text-white py-3 rounded-xl font-semibold hover:bg-[#0d3d8a] transition shadow-lg shadow-[#1057C1]/30"
          >
            Sign In
          </button>

          {/* REGISTER LINK */}
          <p className="text-sm text-center text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-[#1057C1] font-medium hover:underline"
            >
              Create Account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
