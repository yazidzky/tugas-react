import { useState } from "react";
import { Plus } from "lucide-react";

export default function FormMahasiswa({ onSubmit }) {
  const [form, setForm] = useState({ nama: "", nim: "", jurusan: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nama || !form.nim || !form.jurusan)
      return alert("Lengkapi semua field!");
    onSubmit(form);
    setForm({ nama: "", nim: "", jurusan: "" });
  };

  return (
    <div className="bg-white/10 backdrop-blur rounded-2xl shadow-lg p-6 ring-4 ring-white/20 animate-pop">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4 flex items-center gap-2">
        <Plus className="w-6 h-6" /> Tambah Mahasiswa
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {["nama", "nim", "jurusan"].map((field) => (
          <div key={field}>
            <label className="block text-sm font-semibold text-gray-200 capitalize">
              {field}
            </label>
            <input
              name={field}
              value={form[field]}
              onChange={handleChange}
              placeholder={`Masukkan ${field}...`}
              className="w-full mt-1 px-4 py-2 rounded-lg border-2 border-purple-400 bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-cyan-400 transition"
            />
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold py-2 rounded-lg hover:scale-[1.02] transform transition shadow-md"
        >
          Simpan
        </button>
      </form>
    </div>
  );
}
