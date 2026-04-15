import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Clock, Award, BookOpen } from "lucide-react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";

export default function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [materi, setMateri] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const fetchMateri = async () => {
      try {
        const res = await api.get("/materi");
        const data = res.data?.data || res.data || [];
        setMateri(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchMateri();
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f7fa] font-poppins">
      <Sidebar />

      <main className="lg:ml-64">
        {/* HEADER */}
        <header className="bg-white px-6 py-4 flex justify-end">
          <span className="text-gray-800 font-medium">
            {user.name || "User"}
          </span>
        </header>

        <div className="p-6 space-y-8">
          {/* CONTINUE LEARNING */}
          <div>
            <h3 className="text-base font-bold text-[#0a2f6b] mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Continue Learning
            </h3>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {materi.map((item, index) => {
                const progress = Math.floor(Math.random() * 80) + 10;
                const modulesCompleted = Math.floor((progress / 100) * 20);
                const colors = [
                  "from-blue-600 to-blue-400",
                  "from-blue-500 to-blue-300",
                ];
                const color = colors[index % colors.length];

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition"
                  >
                    {/* HEADER */}
                    <div
                      className={`h-28 bg-gradient-to-r ${color} relative flex items-center justify-center`}
                    >
                      <span className="text-white font-bold text-lg">
                        {item.judul}
                      </span>

                      <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-md text-xs font-medium text-blue-600">
                        {progress}%
                      </div>
                    </div>

                    {/* BODY */}
                    <div className="p-4">
                      <h4 className="font-bold text-[#0a2f6b] mb-1 text-sm">
                        {item.judul}
                      </h4>

                      <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                        {item.deskripsi}
                      </p>

                      {/* PROGRESS */}
                      <div className="mb-3">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-500">Progress</span>
                          <span className="text-blue-600 font-medium">
                            {modulesCompleted}/20 Modules
                          </span>
                        </div>

                        <div className="h-1.5 bg-gray-200 rounded-full">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>

                      <button
                        onClick={() => navigate(`/submateri/${item.id}`)}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* COMPLETED COURSES */}
          <div>
            <h3 className="text-base font-bold text-[#0a2f6b] mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Completed Courses
            </h3>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition">
                <div className="h-28 bg-gradient-to-r from-green-500 to-green-400 flex items-center justify-center relative">
                  <span className="text-white font-bold text-lg">HTML</span>

                  <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-md text-xs font-medium text-green-600 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Done
                  </div>
                </div>

                <div className="p-4">
                  <h4 className="font-bold text-green-600 mb-1 text-sm">
                    HTML & CSS Basics
                  </h4>

                  <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                    Build solid foundation in web development with semantic
                    markup and styling
                  </p>

                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Completed</span>
                      <span className="text-green-600 font-medium">
                        20/20 Modules
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-200 rounded-full">
                      <div className="h-full bg-green-500 rounded-full w-full"></div>
                    </div>
                  </div>

                  <button className="w-full border border-green-600 text-green-600 py-2 rounded-lg text-sm font-medium hover:bg-blue-50 transition">
                    Relearn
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
