import sigiriyaImg from "./sigiriya.webp";

function App() {
  const featuredPlaces = [
    {
      name: "Sigiriya",
      country: "Sri Lanka",
      image: sigiriyaImg,
    },
    {
      name: "Santorini",
      country: "Greece",
      image:
        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Bali",
      country: "Indonesia",
      image:
        "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-[#6F1020] px-4 py-6 md:px-8">
      <div className="mx-auto max-w-7xl rounded-[32px] bg-[#F6EFE8] p-4 shadow-2xl md:p-6">
        {/* Navbar */}
        <nav className="flex items-center justify-between px-4 py-4 md:px-8">
          <div className="text-sm font-medium text-[#5B342B] md:text-base">
            Home
          </div>

          <ul className="hidden gap-8 text-sm font-medium text-[#5B342B] md:flex">
            <li className="cursor-pointer hover:text-black">Destinations</li>
            <li className="cursor-pointer hover:text-black">Explore</li>
            <li className="cursor-pointer hover:text-black">About</li>
            <li className="cursor-pointer hover:text-black">Contact</li>
          </ul>

          <div className="text-lg font-semibold tracking-[0.2em] text-[#5B342B] md:text-xl">
            VOYAGE
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-[28px]">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
            alt="Travel"
            className="h-[520px] w-full object-cover md:h-[620px]"
          />

          <div className="absolute inset-0 bg-black/30"></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-white/90 md:text-base">
              Luxury Travel Explorer
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl">
              Discover Extraordinary Destinations Across The World
            </h1>

            <p className="mt-5 max-w-2xl text-sm text-white/90 md:text-base">
              Explore iconic places, hidden gems, and unforgettable travel
              experiences in a beautifully curated way.
            </p>
          </div>

          {/* Floating Search Box */}
          <div className="absolute -bottom-16 left-1/2 w-[92%] -translate-x-1/2 rounded-[24px] bg-[#F6EFE8] px-4 py-5 shadow-xl md:w-[88%] md:px-8 md:py-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-end">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#5B342B]">
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="Search place"
                  className="w-full rounded-xl border border-[#D8CABE] bg-white px-4 py-3 text-[#3B241C] placeholder:text-[#9A7B6B] outline-none focus:border-[#7A1E2C]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#5B342B]">
                  Region
                </label>
                <select className="w-full rounded-xl border border-[#D8CABE] bg-white px-4 py-3 text-[#3B241C] outline-none focus:border-[#7A1E2C]">
                  <option>All Regions</option>
                  <option>Asia</option>
                  <option>Europe</option>
                  <option>Middle East</option>
                  <option>Africa</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#5B342B]">
                  Travel Type
                </label>
                <select className="w-full rounded-xl border border-[#D8CABE] bg-white px-4 py-3 text-[#3B241C] outline-none focus:border-[#7A1E2C]">
                  <option>Any Type</option>
                  <option>Beach</option>
                  <option>Adventure</option>
                  <option>Nature</option>
                  <option>Luxury</option>
                  <option>Heritage</option>
                </select>
              </div>

              <button className="rounded-xl bg-[#7A1E2C] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#5F1420]">
                Explore Now
              </button>
            </div>
          </div>
        </section>

        <div className="h-24 md:h-28"></div>

        {/* Featured Destinations */}
        <section className="px-4 py-8 md:px-8 md:py-12">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-[#8A6A5B]">
                Featured Picks
              </p>

              <h2 className="mt-2 text-3xl font-semibold text-[#3B241C] md:text-4xl">
                Curated Destinations
              </h2>
            </div>

            <button className="hidden rounded-full border border-[#CDB9AA] px-5 py-2 text-sm text-[#5B342B] md:block">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredPlaces.map((place, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[24px] bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="h-64 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="text-2xl font-semibold text-[#3B241C]">
                    {place.name}
                  </h3>

                  <p className="mt-1 text-sm text-[#8A6A5B]">{place.country}</p>

                  <p className="mt-3 text-sm leading-6 text-[#5B342B]">
                    Discover breathtaking views, culture, and unforgettable
                    experiences in {place.name}.
                  </p>

                  <button className="mt-5 text-sm font-medium text-[#7A1E2C]">
                    Explore More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
