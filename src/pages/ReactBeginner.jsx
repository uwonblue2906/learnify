export default function ReactBeginner() {
  return (
    <div className="min-h-screen flex bg-gray-900">
      <div className="w-64 bg-blue-600 text-white p-6">
        <h1 className="text-xl font-bold mb-6">Learnify</h1>

        <div className="space-y-3">
          <p>Dashboard</p>
          <p className="bg-blue-500 p-2 rounded">Courses</p>
          <p>Account</p>
          <p>Logout</p>
        </div>
      </div>

      <div className="flex-1 flex justify-center items-center p-6">
        <div className="bg-white w-[700px] rounded shadow p-6">
          <h2 className="text-2xl font-semibold mb-4">React Beginner</h2>

          <div className="bg-cyan-400 h-48 rounded flex items-center justify-center text-white mb-4">
            Video Materi
          </div>

          <p className="text-gray-600 mb-4">
            React adalah library JavaScript yang digunakan untuk membuat
            tampilan website menjadi lebih cepat dan interaktif.
          </p>

          <h3 className="font-semibold mb-2">Materi yang dipelajari</h3>
          <p className="text-sm text-gray-600">
            - Pengenalan React - Component - Props dan State
          </p>

          <button className="mt-6 bg-blue-600 text-white px-4 py-2 rounded">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
