const Profile = () => {
  return (
    <section className="px-16 py-16">
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-semibold">Colorful New Arrivals</h2>
        <span className="text-black-700 cursor-pointer">view all</span>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(item => (
          <div key={item} className="h-64 bg-gray-300 rounded"></div>
        ))}
      </div>
    </section>
  )
}

export default Profile
