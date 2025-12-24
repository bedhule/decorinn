const products = [
  { id: 1, name: "Plant A", price: 700000, img: "/mejahh.jpg" },
  { id: 2, name: "Plant B", price: 250000, img: "/kursi.jpg" },
  { id: 3, name: "Plant C", price: 200000, img: "/elmari.jpg" },
  { id: 4, name: "Plant D", price: 900000, img: "/sofa1.jpg" }
]

const Category = ({ cart = [], onBuy, onRemove }) => {
  return (
    <section className="px-16 py-16">
      <div className="grid grid-cols-4 gap-6">
        {products.map(item => {
          const cartItem = cart.find(c => c.id === item.id)

          return (
            <div key={item.id} className="bg-white shadow rounded p-4">
              <img
                src={item.img}
                alt={item.name}
                className="h-40 w-full object-cover rounded mb-4"
              />

              <h3 className="font-medium">{item.name}</h3>
              <p>Rp {item.price.toLocaleString()}</p>

              {!cartItem ? (
                <button
                  onClick={() => onBuy(item)}
                  className="mt-3 border px-4 py-1 rounded hover:bg-slate-600 hover:text-white"
                >
                  Buy
                </button>
              ) : (
                <div className="mt-3 flex items-center gap-3 border rounded px-3 py-1 w-fit">
                  <button onClick={() => onRemove(item.id)}>−</button>
                  <span>{cartItem.qty}</span>
                  <button onClick={() => onBuy(item)}>+</button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Category
