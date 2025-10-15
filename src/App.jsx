import { useState, useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";
import FormMahasiswa from "./components/FormMahasiswa";
import ListMahasiswa from "./components/ListMahasiswa";

function App() {
  const [data, setData] = useState(
    () => JSON.parse(localStorage.getItem("mhs")) ?? []
  );

  useEffect(() => {
    localStorage.setItem("mhs", JSON.stringify(data));
  }, [data]);

  const tambahMahasiswa = (mhs) => {
    const baru = { ...mhs, id: crypto.randomUUID() };
    setData((d) => [...d, baru]);
    toast.success("Data berhasil ditambahkan!");
  };

  const hapusMahasiswa = (id) => {
    setData((d) => d.filter((x) => x.id !== id));
    toast("Data dihapus", { icon: "🗑️" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900 dark:from-black dark:to-gray-900">
      <Toaster position="top-center" />
      <div className="container mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-10 text-center animate-fadeIn">
          📚 Manajemen Data Mahasiswa
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          <FormMahasiswa onSubmit={tambahMahasiswa} />
          <ListMahasiswa data={data} onDelete={hapusMahasiswa} />
        </div>
      </div>
    </div>
  );
}

export default App;
