const SearchBar = () => {
  return (
    <section className="bg-gray-100 px-16 py-10">
      <div className="flex">
        <input
          type="text"
          placeholder="Search for products..."
          className="flex-1 px-4 py-3 border rounded-l"
        />
        <button className="bg-slate-600 text-white px-6 rounded-r">
          Search
        </button>
      </div>
    </section>
  )
}

export default SearchBar
