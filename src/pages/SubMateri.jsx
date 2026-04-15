import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { BookOpen, ChevronLeft } from "lucide-react";
import api from "../api/axios";
import Sidebar from "../components/Sidebar";

export default function SubMateri() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [materi, setMateri] = useState(null);
  const [subMateri, setSubMateri] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await api.get(`/materi/${id}`);

        setMateri(res.data);
        setSubMateri(res.data.sub_materis || []);
      } catch (err) {
        console.error("ERROR:", err);
        setSubMateri([]);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchDetail();
    }
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />

      <main className="lg:ml-64 p-6">
        {/* BACK */}
        <button
          onClick={() => navigate("/courses")}
          className="flex items-center gap-2 mb-4 text-sm text-gray-600 hover:text-black"
        >
          <ChevronLeft size={18} />
          Kembali
        </button>

        {/* TITLE */}
        <h1 className="text-2xl font-bold mb-6 text-[#1057C1]">
          {materi?.judul || "Detail Materi"}
        </h1>

        {/* CONTENT */}
        {loading ? (
          <p>Loading...</p>
        ) : subMateri.length === 0 ? (
          <p>Belum ada submateri 😢</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subMateri.map((item) => (
              <Link to={`/submateri/${item.id}`} key={item.id}>
                <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition cursor-pointer">
                  <h2 className="text-lg font-bold text-[#1057C1] mb-2">
                    {item.judul}
                  </h2>

                  <p className="text-sm text-gray-500 mb-4">{item.ringkasan}</p>

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <BookOpen size={16} />
                    <span>Sub Materi</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
