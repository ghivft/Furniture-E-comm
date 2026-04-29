import { useState } from "react";
import { FiMapPin, FiBriefcase, FiClock } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const openings = [
  { id: 1, title: "Senior Frontend Developer", dept: "Engineering", location: "Accra, Ghana", type: "Full-time", desc: "Build beautiful, performant web experiences using React and Tailwind CSS." },
  { id: 2, title: "Product Designer", dept: "Design", location: "Remote", type: "Full-time", desc: "Shape the visual identity and user experience of our platform." },
  { id: 3, title: "Customer Support Specialist", dept: "Customer Success", location: "Accra, Ghana", type: "Full-time", desc: "Help our customers have an exceptional shopping experience." },
  { id: 4, title: "Marketing Manager", dept: "Marketing", location: "Hybrid", type: "Full-time", desc: "Drive brand awareness and growth through creative campaigns." },
  { id: 5, title: "Warehouse & Logistics Coordinator", dept: "Operations", location: "Accra, Ghana", type: "Full-time", desc: "Ensure orders are fulfilled accurately and delivered on time." },
  { id: 6, title: "Content Writer (Part-time)", dept: "Marketing", location: "Remote", type: "Part-time", desc: "Create engaging blogs, product descriptions, and social content." },
];

const perks = [
  { emoji: "🏠", title: "Remote Friendly", desc: "Many roles are fully remote or hybrid." },
  { emoji: "📈", title: "Growth Opportunities", desc: "We invest in your career development." },
  { emoji: "🎉", title: "Great Culture", desc: "A team that celebrates wins together." },
  { emoji: "🏥", title: "Health Benefits", desc: "Comprehensive health coverage for all staff." },
  { emoji: "💰", title: "Competitive Pay", desc: "Market-rate salaries reviewed annually." },
  { emoji: "🛋️", title: "Furniture Discount", desc: "30% staff discount on all products." },
];

export default function Careers() {
  const [applied, setApplied] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />

      {/* Hero */}
      <section className="page-shell pt-24 pb-14 text-center">
        <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-2">Careers</p>
        <h1 className="text-3xl font-bold text-gray-900 leading-tight md:text-4xl mb-3">
          Build Your Career With Us
        </h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
          Join a passionate, growing team that's redefining the furniture shopping experience.
          We're hiring talented people across multiple departments.
        </p>
      </section>

      {/* Perks */}
      <section className="page-shell pb-12">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {perks.map((perk) => (
            <div key={perk.title} className="bg-white rounded-2xl p-4 shadow-sm text-center flex flex-col items-center gap-2 hover:shadow-md transition-shadow">
              <span className="text-2xl">{perk.emoji}</span>
              <p className="text-xs font-bold text-gray-900">{perk.title}</p>
              <p className="text-xs text-gray-400 leading-relaxed">{perk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Positions */}
      <section className="page-shell py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Open Positions</h2>
        <div className="flex flex-col gap-4">
          {openings.map((job) => (
            <div key={job.id} className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-sm font-bold text-gray-900">{job.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed max-w-lg">{job.desc}</p>
                <div className="flex items-center gap-3 flex-wrap mt-1">
                  <span className="flex items-center gap-1 text-xs text-gray-400"><FiBriefcase size={11} /> {job.dept}</span>
                  <span className="flex items-center gap-1 text-xs text-gray-400"><FiMapPin size={11} /> {job.location}</span>
                  <span className="flex items-center gap-1 text-xs text-gray-400"><FiClock size={11} /> {job.type}</span>
                </div>
              </div>
              {applied === job.id ? (
                <span className="text-xs font-semibold text-green-500 bg-green-50 px-4 py-2 rounded-full shrink-0">
                  ✓ Applied!
                </span>
              ) : (
                <button
                  onClick={() => setApplied(job.id)}
                  className="bg-gray-900 text-white text-xs font-semibold px-5 py-2.5 rounded-xl hover:bg-violet-700 transition-colors shrink-0 w-fit"
                >
                  Apply Now
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="page-shell py-12">
        <div className="bg-gray-900 rounded-3xl px-8 py-12 flex flex-col items-center text-center gap-4">
          <h2 className="text-2xl font-bold text-white">Don't See Your Role?</h2>
          <p className="text-sm text-gray-400 max-w-md">We're always open to hearing from talented people. Send us your CV and we'll keep you in mind for future openings.</p>
          <a href="mailto:careers@furnitureshop.com" className="bg-violet-600 text-white text-sm font-semibold px-8 py-3 rounded-full hover:bg-violet-700 transition-colors">
            Send Your CV
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
