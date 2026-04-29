import { useState } from "react";
// import { useNavigate } from "react-router-dom";
import { FiMapPin, FiPhone, FiMail, FiSend } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const contactInfo = [
  {
    icon: <FiMapPin size={20} />,
    title: "Our Location",
    detail: "123 Furniture Ave, Accra, Ghana",
  },
  {
    icon: <FiPhone size={20} />,
    title: "Phone Number",
    detail: "+233 55 123 4567",
  },
  {
    icon: <FiMail size={20} />,
    title: "Email Address",
    detail: "hello@furnitureshop.com",
  },
];

const faqs = [
  { q: "What is your return policy?", a: "We offer a 30-day return policy on all items in original condition. Simply contact our support team to initiate a return." },
  { q: "Do you offer free delivery?", a: "Yes! We offer free delivery on all orders above $100. For smaller orders, a flat delivery fee of $24 applies." },
  { q: "How long does delivery take?", a: "Standard delivery takes 3–7 business days. Express delivery (1–2 days) is available at checkout for an additional fee." },
  { q: "Can I track my order?", a: "Absolutely. Once your order ships, you'll receive a tracking link via email so you can follow your delivery in real time." },
];

export default function ContactUs() {
//   const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleInput = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />

      {/* Hero */}
      <section className="page-shell pt-24 pb-14 text-center">
        <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-2">Contact Us</p>
        <h1 className="text-3xl font-bold text-gray-900 leading-tight md:text-4xl mb-3">
          We'd Love to Hear From You
        </h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
          Have a question, feedback, or just want to say hello? Fill out the form below
          and our team will get back to you within 24 hours.
        </p>
      </section>

      {/* Contact Cards */}
      <section className="page-shell pb-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {contactInfo.map((info) => (
            <div key={info.title} className="bg-white rounded-2xl p-6 shadow-sm flex flex-col items-center text-center gap-3 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center text-violet-600">
                {info.icon}
              </div>
              <h3 className="text-sm font-bold text-gray-900">{info.title}</h3>
              <p className="text-xs text-gray-500">{info.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="page-shell py-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">

          {/* Contact Form */}
          <div className="flex-1 bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-5">Send Us a Message</h2>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <FiSend size={28} className="text-green-500" />
                </div>
                <h3 className="text-base font-bold text-gray-900">Message Sent!</h3>
                <p className="text-sm text-gray-500">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-violet-500 hover:underline mt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Your Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleInput}
                      required
                      placeholder="John Doe"
                      className="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-violet-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleInput}
                      required
                      placeholder="john@example.com"
                      className="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-violet-400 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Subject</label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleInput}
                    placeholder="How can we help?"
                    className="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-violet-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleInput}
                    required
                    rows={5}
                    placeholder="Write your message here..."
                    className="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-violet-400 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors group"
                >
                  Send Message
                  <FiSend size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>

          {/* Right Side — Map + Social */}
          <div className="flex flex-col gap-4 lg:w-80 shrink-0">

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden h-52">
              <iframe
                title="Store Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254508.52729189576!2d-0.2661!3d5.6037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2b7a773%3A0xbed14ed8650e2dd3!2sAccra%2C%20Ghana!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h3 className="text-sm font-bold text-gray-900 mb-4">Follow Us</h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: <FaFacebookF size={13} />, label: "Facebook", color: "bg-blue-100 text-blue-600" },
                  { icon: <FaInstagram size={13} />, label: "Instagram", color: "bg-pink-100 text-pink-600" },
                  { icon: <FaTwitter size={13} />, label: "Twitter", color: "bg-sky-100 text-sky-600" },
                  { icon: <FaLinkedinIn size={13} />, label: "LinkedIn", color: "bg-blue-100 text-blue-700" },
                ].map((s) => (
                  <a key={s.label} href="#" className="flex items-center gap-3 group">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center ${s.color}`}>
                      {s.icon}
                    </span>
                    <span className="text-sm text-gray-600 group-hover:text-violet-600 transition-colors">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-shell py-12">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-2">FAQ</p>
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Frequently Asked Questions</h2>
        </div>
        <div className="max-w-2xl mx-auto flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold text-gray-800">{faq.q}</span>
                <span className={`text-violet-500 text-lg font-bold transition-transform duration-200 ${openFaq === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4">
                  <p className="text-xs text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
