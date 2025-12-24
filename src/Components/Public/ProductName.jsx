const ProductName = () => {
  return (
    <section className="bg-gray-300 text-white px-16 py-20 grid grid-cols-2 gap-12">
      {/* KIRI */}
      <div>
        <h1 className="text-5xl font-light leading-tight">
          Happiness <br />
          blooms from <br />
          within
        </h1>
        <p className="mt-6 text-white">
          Our environment reflects our attitude and expectations.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-white text-black px-6 py-2 rounded">
            Shop now
          </button>
          <button className="bg-slate-600 border border-black px-6 py-2 rounded">
            Explore plants
          </button>
        </div>
      </div>

      {/* KANAN (GAMBAR) */}
      <div className="grid grid-cols-2 gap-4">
        <img
          src="../meja.jpg"
          alt="Plant"
          className="h-55 w-full rounded"
        />
        <img
          src="../lampu.jpg"
          alt="Plant"
          className="h-110 w-full object-cover rounded row-span-2"
        />
        <img
          src="../korsi.jpg"
          alt="Plant"
          className="h-50 w-full object-cover rounded"
        />
      </div>
    </section>
  );
};

export default ProductName;
