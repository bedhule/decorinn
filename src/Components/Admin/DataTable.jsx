function DataTable({ products, onDelete }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      {" "}
      <h2 className="text-lg font-semibold mb-4">Data Produk</h2>{" "}
      <table className="w-full border">
        {" "}
        <thead className="bg-gray-200">
          {" "}
          <tr>
            {" "}
            <th className="border px-4 py-2">Nama</th>{" "}
            <th className="border px-4 py-2">Kategori</th>{" "}
            <th className="border px-4 py-2">Harga</th>{" "}
            <th className="border px-4 py-2">Aksi</th>{" "}
          </tr>{" "}
        </thead>{" "}
        <tbody>
          {" "}
          {products.length === 0 && (
            <tr>
              {" "}
              <td colSpan="4" className="text-center py-4">
                {" "}
                Belum ada produk{" "}
              </td>{" "}
            </tr>
          )}{" "}
          {products.map((item) => (
            <tr key={item.id}>
              {" "}
              <td className="border px-4 py-2">{item.name}</td>{" "}
              <td className="border px-4 py-2">{item.category}</td>{" "}
              <td className="border px-4 py-2">
                {" "}
                Rp {item.price.toLocaleString()}{" "}
              </td>{" "}
              <td className="border px-4 py-2">
                {" "}
                <button
                  onClick={() => onDelete(item.id)}
                  className="text-red-600 hover:underline"
                >
                  {" "}
                  Hapus{" "}
                </button>{" "}
              </td>{" "}
            </tr>
          ))}{" "}
        </tbody>{" "}
      </table>{" "}
    </div>
  );
}
export default DataTable;
