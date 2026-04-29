import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { TbDiamond, TbTruck, TbShieldCheck, TbHeart } from "react-icons/tb";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const team = [
  { name: "Sarah Mitchell", role: "Founder & CEO", avatar: "https://i.pravatar.cc/150?img=47" },
  { name: "James Okonkwo", role: "Head of Design", avatar: "https://i.pravatar.cc/150?img=12" },
  { name: "Priya Nair", role: "Product Manager", avatar: "https://i.pravatar.cc/150?img=25" },
  { name: "Lucas Weber", role: "Lead Developer", avatar: "https://i.pravatar.cc/150?img=8" },
];

const values = [
  { icon: <TbDiamond size={24} />, title: "Quality First", desc: "Every piece of furniture we offer is crafted with the highest standards of material and workmanship." },
  { icon: <TbHeart size={24} />, title: "Customer Love", desc: "We put our customers at the heart of everything we do — from browsing to delivery and beyond." },
  { icon: <TbTruck size={24} />, title: "Fast Delivery", desc: "We ensure your furniture arrives safely and on time, wherever you are in the country." },
  { icon: <TbShieldCheck size={24} />, title: "Trusted Brand", desc: "With 5k+ happy customers and 100+ five-star reviews, we're a name you can trust." },
];

const stats = [
  { value: "10x", label: "Productivity Increase" },
  { value: "5k+", label: "Happy Customers" },
  { value: "300%", label: "Return on Investment" },
  { value: "100+", label: "5-Star Reviews" },
];

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />

      {/* Hero */}
      <section className="page-shell pt-24 pb-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex-1 flex flex-col gap-5">
            <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest">About Us</p>
            <h1 className="text-3xl font-bold text-gray-900 leading-tight md:text-4xl lg:text-5xl">
              We Craft Spaces <br />
              <span className="relative inline-block text-violet-600">
                You Love to Live In
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 8" fill="none">
                  <path d="M2 6 C75 2, 225 2, 298 6" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-gray-500 text-sm leading-relaxed max-w-md md:text-base">
              Founded with a passion for modern living, our furniture store brings together
              thoughtful design, premium materials, and unbeatable value — helping thousands of
              homes tell their unique stories.
            </p>
            <button
              onClick={() => navigate("/shop")}
              className="flex items-center gap-2 bg-gray-900 text-white text-sm font-semibold px-6 py-3 rounded-full w-fit hover:bg-violet-700 transition-all group"
            >
              Shop Collection
              <FiArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="flex-1 w-full max-w-md mx-auto lg:max-w-none">
            <div className="grid grid-cols-2 gap-3 h-72 sm:h-80 lg:h-96">
              <div className="rounded-2xl overflow-hidden row-span-2">
                <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80" alt="furniture" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80" alt="chair" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80" alt="sofa" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="page-shell py-12">
        <div className="bg-white rounded-3xl shadow-sm p-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.value} className="flex flex-col items-center gap-1 text-center">
              <span className="text-3xl font-extrabold text-violet-600 md:text-4xl">{stat.value}</span>
              <span className="text-xs text-gray-500">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="page-shell py-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex-1 rounded-3xl overflow-hidden h-64 sm:h-80 lg:h-96">
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80"
              alt="our story"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 flex flex-col gap-4">
            <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest">Our Story</p>
            <h2 className="text-2xl font-bold text-gray-900 leading-tight md:text-3xl">
              From a Small Workshop to a Nationwide Brand
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              It all started in 2015 with a small workshop and a big dream — to make beautiful,
              functional furniture accessible to everyone. Over the years, we've grown into a
              trusted brand serving thousands of homes across the country.
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">
              We partner with skilled craftsmen and sustainable suppliers to ensure every item
              we sell meets our high standards. Our team is passionate about design, and it
              shows in every product we offer.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="page-shell py-12">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-2">What We Stand For</p>
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.title} className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-3 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center text-violet-600">
                {value.icon}
              </div>
              <h3 className="text-sm font-bold text-gray-900">{value.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="page-shell py-12">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-2">The People Behind It</p>
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Meet Our Team</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="bg-white rounded-2xl p-5 shadow-sm flex flex-col items-center gap-3 text-center hover:shadow-md transition-shadow">
              <img src={member.avatar} alt={member.name} className="w-16 h-16 rounded-full object-cover ring-2 ring-violet-100" />
              <div>
                <p className="text-sm font-bold text-gray-900">{member.name}</p>
                <p className="text-xs text-violet-500">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="page-shell py-12">
        <div className="bg-gray-900 rounded-3xl px-8 py-12 flex flex-col items-center text-center gap-5">
          <h2 className="text-2xl font-bold text-white md:text-3xl">Ready to Transform Your Space?</h2>
          <p className="text-sm text-gray-400 max-w-md">Browse our curated collection and find the perfect piece for every room in your home.</p>
          <button
            onClick={() => navigate("/shop")}
            className="flex items-center gap-2 bg-violet-600 text-white text-sm font-semibold px-8 py-3 rounded-full hover:bg-violet-700 transition-all group"
          >
            Explore Now
            <FiArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
