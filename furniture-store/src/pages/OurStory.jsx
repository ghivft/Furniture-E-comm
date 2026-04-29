import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const milestones = [
  { year: "2015", title: "The Beginning", desc: "Founded in a small workshop in Accra, Ghana, with a dream to make beautiful furniture accessible to everyone." },
  { year: "2017", title: "First Store Opened", desc: "We opened our first physical showroom, welcoming hundreds of customers through our doors every week." },
  { year: "2019", title: "Online Launch", desc: "We launched our e-commerce platform, reaching customers nationwide and expanding our catalogue to 200+ products." },
  { year: "2021", title: "5,000 Customers", desc: "We celebrated serving over 5,000 happy customers and earned our first batch of 100+ five-star reviews." },
  { year: "2023", title: "Sustainability Pledge", desc: "We committed to sourcing 80% of our materials from sustainable suppliers by 2025." },
  { year: "2025", title: "Today", desc: "We continue to grow, innovate, and bring the best in modern furniture design to homes across the country." },
];

export default function OurStory() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />

      {/* Hero */}
      <section className="page-shell pt-24 pb-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex-1 flex flex-col gap-5">
            <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest">Our Story</p>
            <h1 className="text-3xl font-bold text-gray-900 leading-tight md:text-4xl lg:text-5xl">
              From a Small Workshop <br />
              <span className="text-violet-600">to a Nationwide Brand</span>
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed max-w-md md:text-base">
              It all started with a simple belief — that everyone deserves a home they love. 
              Our journey from a tiny workshop to a trusted furniture brand is built on passion, 
              craftsmanship, and the trust of thousands of customers.
            </p>
            <button onClick={() => navigate("/shop")} className="flex items-center gap-2 bg-gray-900 text-white text-sm font-semibold px-6 py-3 rounded-full w-fit hover:bg-violet-700 transition-all group">
              Shop Our Collection <FiArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="flex-1 rounded-3xl overflow-hidden h-64 sm:h-80 lg:h-96">
            <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80" alt="our story" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="page-shell py-12">
        <div className="bg-gray-900 rounded-3xl px-8 py-12 grid grid-cols-1 gap-8 md:grid-cols-3 text-center">
          {[
            { title: "Our Mission", desc: "To make beautiful, quality furniture accessible to every home, without compromise." },
            { title: "Our Vision", desc: "A world where everyone lives in a space that reflects their personality and brings them joy." },
            { title: "Our Values", desc: "Quality, integrity, sustainability, and customer love — the four pillars everything we do is built on." },
          ].map((item) => (
            <div key={item.title} className="flex flex-col gap-3">
              <h3 className="text-base font-bold text-violet-400">{item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="page-shell py-12">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-2">How We Got Here</p>
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Our Journey</h2>
        </div>
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-violet-200 md:left-1/2" />
          <div className="flex flex-col gap-8">
            {milestones.map((m, i) => (
              <div key={m.year} className={`relative flex gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} md:gap-0`}>
                <div className="md:w-1/2 md:px-8">
                  <div className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition-shadow">
                    <span className="text-xs font-bold text-violet-500 uppercase">{m.year}</span>
                    <h3 className="text-sm font-bold text-gray-900 mt-1 mb-2">{m.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
                <div className="absolute left-3 top-5 w-3 h-3 bg-violet-600 rounded-full border-2 border-white shadow md:left-1/2 md:-translate-x-1.5" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
