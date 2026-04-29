import { useState } from "react";
import { FiSearch, FiPackage, FiRefreshCw, FiTruck, FiCreditCard, FiMessageCircle, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const categories = [
  { icon: <FiPackage size={22} />, label: "Orders", desc: "Track, modify or cancel orders" },
  { icon: <FiTruck size={22} />, label: "Delivery", desc: "Shipping times and tracking" },
  { icon: <FiRefreshCw size={22} />, label: "Returns", desc: "How to return or exchange" },
  { icon: <FiCreditCard size={22} />, label: "Payments", desc: "Billing and payment issues" },
  { icon: <FiMessageCircle size={22} />, label: "Contact", desc: "Talk to our support team" },
];

const faqs = [
  { q: "How do I track my order?", a: "Once your order ships, you'll receive a tracking link via email. You can also visit your order history in your account to see real-time updates." },
  { q: "Can I change or cancel my order?", a: "Orders can be modified or cancelled within 2 hours of placing them. After that, please contact our support team and we'll do our best to help." },
  { q: "What is your return policy?", a: "We offer a 30-day hassle-free return policy. Items must be in original condition. Contact us to initiate a return and we'll arrange a pickup." },
  { q: "How long does delivery take?", a: "Standard delivery takes 3–7 business days. Express delivery (1–2 days) is available at checkout for an additional fee." },
  { q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, PayPal, Google Pay, and Cash on Delivery for select areas." },
  { q: "Is my payment information secure?", a: "Yes! All transactions are encrypted and processed through our secure payment gateway. We never store your card details." },
  { q: "Do you offer assembly services?", a: "Yes, we offer assembly services in select cities for a small fee. You can add this at checkout." },
  { q: "How do I apply a promo code?", a: "Enter your promo code in the designated field at checkout and click 'Apply'. The discount will be reflected in your order total." },
];

export default function SupportCenter() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const filtered = faqs.filter((f) =>
    f.q.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />

      {/* Hero */}
      <section className="page-shell pt-24 pb-14 text-center">
        <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-2">Support Center</p>
        <h1 className="text-3xl font-bold text-gray-900 leading-tight md:text-4xl mb-3">How Can We Help?</h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed mb-6">
          Search our help articles or browse by category below.
        </p>
        {/* Search */}
        <div className="max-w-md mx-auto flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2.5 shadow-sm">
          <FiSearch size={16} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for help..."
            className="flex-1 text-sm outline-none bg-transparent"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="page-shell pb-12">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => cat.label === "Contact" && navigate("/contact")}
              className="bg-white rounded-2xl p-5 shadow-sm flex flex-col items-center gap-2 text-center hover:shadow-md hover:border-violet-300 border border-transparent transition-all"
            >
              <div className="w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center text-violet-600">
                {cat.icon}
              </div>
              <p className="text-sm font-bold text-gray-900">{cat.label}</p>
              <p className="text-xs text-gray-400">{cat.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="page-shell py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          {search ? `Results for "${search}"` : "Frequently Asked Questions"}
        </h2>
        {filtered.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-400 text-sm">No results found. Try a different search or <button onClick={() => navigate("/contact")} className="text-violet-500 hover:underline">contact us</button>.</p>
          </div>
        ) : (
          <div className="max-w-2xl flex flex-col gap-3">
            {filtered.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-gray-800">{faq.q}</span>
                  {openFaq === i ? <FiChevronUp size={15} className="text-violet-500 shrink-0" /> : <FiChevronDown size={15} className="text-gray-400 shrink-0" />}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4">
                    <p className="text-xs text-gray-500 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Still need help */}
      <section className="page-shell py-12">
        <div className="bg-gray-900 rounded-3xl px-8 py-12 flex flex-col items-center text-center gap-4">
          <h2 className="text-2xl font-bold text-white">Still Need Help?</h2>
          <p className="text-sm text-gray-400 max-w-md">Our support team is available Monday–Friday, 8am–6pm. We typically respond within a few hours.</p>
          <button onClick={() => navigate("/contact")} className="bg-violet-600 text-white text-sm font-semibold px-8 py-3 rounded-full hover:bg-violet-700 transition-colors">
            Contact Us
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
