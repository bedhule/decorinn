import { useState } from "react";

function FormData({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    onAdd({
      name: form.name,
      category: form.category,
      price: Number(form.price)
    });

    setForm({
      name: "",
      category: "",
      price: ""
    });
  }

  return (
    <div className="bg-gray-200 p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">
        Tambah Produk
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          placeholder="Nama Produk"
          value={form.name}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />

        <input
          name="category"
          placeholder="Kategori"
          value={form.category}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />

        <input
          name="price"
          type="number"
          placeholder="Harga"
          value={form.price}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />

        <button className="bg-slate-600 text-white px-6 py-2 rounded">
          Simpan
        </button>
      </form>
    </div>
  );
}

export default FormData;
