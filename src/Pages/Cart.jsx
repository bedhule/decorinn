const Cart = ({ cart = [], onRemove }) => {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <section className="px-16 py-16">
      <h2 className="text-2xl font-semibold mb-6">
        Keranjang Belanja
      </h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">
          Keranjang masih kosong
        </p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-white p-4 rounded shadow"
            >
              <div>
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-sm text-gray-600">
                  Rp.{item.price} x {item.qty}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-semibold">
                  Rp.{item.price * item.qty}
                </span>
                <button
                  onClick={() => onRemove && onRemove(item.id)}
                  className="text-red-600 hover:underline"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}

          <div className="text-right font-bold text-xl mt-6">
            Total: Rp.{total}
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;
