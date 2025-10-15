// src/components/ListMahasiswa.jsx
import { Trash2, User } from "lucide-react";

export default function ListMahasiswa({ data, onDelete }) {
  if (!data.length)
    return (
      <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg p-6 ring-4 ring-white/30 text-center text-gray-600 animate-pop">
        Belum ada data.
      </div>
    );

  return (
    <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg p-6 ring-4 ring-white/30 animate-pop">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 flex items-center gap-2">
        <User className="w-6 h-6" /> Daftar Mahasiswa
      </h2>

      {/* ====== PENAMPUNG UTUH ====== */}
      <div className="w-full rounded-lg border border-purple-200 overflow-x-auto">
        <table className="w-full text-sm md:text-base table-auto">
          <thead className="sticky top-0 bg-gradient-to-r from-blue-500 to-purple-500 text-white">
            <tr>
              <th className="px-4 py-3 text-left">Nama</th>
              <th className="px-4 py-3 text-left">NIM</th>
              <th className="px-4 py-3 text-left">Jurusan</th>
              <th className="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {data.map((mhs, idx) => (
              <tr
                key={mhs.id}
                className={`border-b border-blue-100 ${
                  idx % 2 ? "bg-blue-50/60" : "bg-white/60"
                } hover:bg-purple-100 transition`}
              >
                <td className="px-4 py-3 font-semibold text-gray-800 max-w-xs break-words">
                  {mhs.nama}
                </td>
                <td className="px-4 py-3 text-gray-700">{mhs.nim}</td>
                <td className="px-4 py-3 text-gray-700 max-w-xs break-words">
                  {mhs.jurusan}
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => onDelete(mhs.id)}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-1.5 rounded-full hover:shadow-md hover:scale-105 transition inline-flex items-center gap-2"
                  >
                    <Trash2 size={14} /> Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
