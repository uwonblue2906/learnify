import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, Code } from "lucide-react";
import api from "../api/axios";
import Sidebar from "../components/Sidebar";

export default function Content() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await api.get(`/content/${id}`);
        setData(res.data);
      } catch (err) {
        console.error("ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchContent();
    }
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />

      <main className="lg:ml-64 p-6">
        {/* BACK */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-4 text-sm text-gray-600 hover:text-black"
        >
          <ChevronLeft size={18} />
          Kembali
        </button>

        {/* CONTENT */}
        {loading ? (
          <p>Loading...</p>
        ) : !data ? (
          <p>Data tidak ditemukan 😢</p>
        ) : (
          <div className="bg-white p-6 rounded-xl shadow">
            {/* JUDUL */}
            <h1 className="text-2xl font-bold text-[#1057C1] mb-4">
              {data.judul || "Materi"}
            </h1>

            {/* ISI */}
            <p className="text-gray-700 leading-relaxed mb-6">
              {data.content?.isi || "Tidak ada isi"}
            </p>

            {/* CODE */}
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-auto">
              <div className="flex items-center gap-2 mb-2 text-white">
                <Code size={16} />
                <span>Contoh Code</span>
              </div>

              <pre className="text-sm whitespace-pre-wrap">
                {data.content?.contoh_code || "// tidak ada code"}
              </pre>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
