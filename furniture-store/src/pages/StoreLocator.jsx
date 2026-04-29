import { useState } from "react";
import { FiMapPin, FiPhone, FiClock, FiSearch } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const stores = [
  {
    id: 1,
    name: "Accra Main Showroom",
    address: "123 Furniture Ave, East Legon, Accra",
    phone: "+233 55 123 4567",
    hours: "Mon–Sat: 9am–7pm, Sun: 11am–5pm",
    city: "Accra",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254508.52729189576!2d-0.2661!3d5.6037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2b7a773%3A0xbed14ed8650e2dd3!2sAccra%2C%20Ghana!5e0!3m2!1sen!2sus!4v1680000000000",
    badge: "Flagship Store",
  },
  {
    id: 2,
    name: "Kumasi Branch",
    address: "45 Adum Street, Kumasi, Ashanti Region",
    phone: "+233 24 987 6543",
    hours: "Mon–Sat: 9am–6pm, Sun: Closed",
    city: "Kumasi",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127490.94649698!2d-1.6235!3d6.6885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdb964b0aa6a2f3%3A0x4f9e4c1234567890!2sKumasi%2C%20Ghana!5e0!3m2!1sen!2sus!4v1680000000000",
    badge: null,
  },
  {
    id: 3,
    name: "Takoradi Outlet",
    address: "12 Market Circle, Takoradi, Western Region",
    phone: "+233 20 456 7890",
    hours: "Mon–Fri: 9am–6pm, Sat: 10am–4pm",
    city: "Takoradi",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127490.94649698!2d-1.7535!3d4.8845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfe7264c7912a987%3A0x1234abcd5678ef!2sTakoradi%2C%20Ghana!5e0!3m2!1sen!2sus!4v1680000000000",
    badge: null,
  },
];

export default function StoreLocator() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(stores[0]);

  const filtered = stores.filter((s) =>
    s.city.toLowerCase().includes(search.toLowerCase()) ||
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />

      {/* Hero */}
      <section className="page-shell pt-24 pb-14 text-center">
        <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-2">Store Locator</p>
        <h1 className="text-3xl font-bold text-gray-900 leading-tight md:text-4xl mb-3">Find a Store Near You</h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed mb-6">
          Visit one of our showrooms to experience our furniture in person. Our friendly staff are ready to help.
        </p>
        {/* Search */}
        <div className="max-w-sm mx-auto flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2.5 shadow-sm">
          <FiSearch size={16} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by city or store name..."
            className="flex-1 text-sm outline-none bg-transparent"
          />
        </div>
      </section>

      {/* Store List + Map */}
      <section className="page-shell pb-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">

          {/* Store Cards */}
          <div className="flex flex-col gap-4 lg:w-80 shrink-0">
            {filtered.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">No stores found for "{search}".</p>
            ) : (
              filtered.map((store) => (
                <button
                  key={store.id}
                  onClick={() => setSelected(store)}
                  className={`text-left bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-2.5 hover:shadow-md transition-all border-2 ${
                    selected.id === store.id ? "border-violet-500" : "border-transparent"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-gray-900">{store.name}</h3>
                    {store.badge && (
                      <span className="text-xs bg-violet-100 text-violet-600 font-semibold px-2 py-0.5 rounded-full shrink-0">
                        {store.badge}
                      </span>
                    )}
                  </div>
                  <p className="flex items-start gap-1.5 text-xs text-gray-500">
                    <FiMapPin size={12} className="mt-0.5 shrink-0 text-violet-400" /> {store.address}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-gray-500">
                    <FiPhone size={12} className="shrink-0 text-violet-400" /> {store.phone}
                  </p>
                  <p className="flex items-start gap-1.5 text-xs text-gray-500">
                    <FiClock size={12} className="mt-0.5 shrink-0 text-violet-400" /> {store.hours}
                  </p>
                </button>
              ))
            )}
          </div>

          {/* Map */}
          <div className="flex-1 bg-white rounded-3xl shadow-sm overflow-hidden h-80 lg:h-auto min-h-64">
            <iframe
              key={selected.id}
              title={selected.name}
              src={selected.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
