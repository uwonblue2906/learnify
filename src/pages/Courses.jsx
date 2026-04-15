import { Clock, BookOpen, ChevronRight } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Courses() {
  const [materi, setMateri] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState({});

  useEffect(() => {
    // Fetch user from localStorage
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
        console.error("ERROR API:", err);
        setMateri([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMateri();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />

      <main className="lg:ml-64">
        {/* HEADER dengan garis putih */}
        <header className="bg-white shadow-sm px-6 py-4 flex justify-end">
          <span className="text-gray-800 font-medium">
            {user.name || "User"}
          </span>
        </header>

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">Materi</h1>

          {loading ? (
            <p>Loading...</p>
          ) : materi.length === 0 ? (
            <p>Belum ada materi </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {materi.map((item) => (
                <Link to={`/materi/${item.id}`} key={item.id}>
                  <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition cursor-pointer">
                    <h2 className="text-lg font-bold text-[#1057C1] mb-2">
                      {item.judul}
                    </h2>

                    <p className="text-sm text-gray-500 mb-4">
                      {item.deskripsi || "Materi pembelajaran"}
                    </p>

                    <div className="flex gap-4 text-sm text-gray-400 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        <span>Flexible</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen size={16} />
                        <span>Learning</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-2 bg-[#1057C1] text-white py-2 rounded-lg">
                      Start
                      <ChevronRight size={18} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
