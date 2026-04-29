import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const pressItems = [
  { outlet: "TechCabal", date: "March 2025", title: "How This Ghanaian Startup is Reinventing Furniture Shopping", excerpt: "TechCabal features our story as one of Africa's fastest-growing e-commerce platforms.", logo: "TC" },
  { outlet: "Business Insider Africa", date: "January 2025", title: "Top 10 African E-Commerce Brands to Watch in 2025", excerpt: "We were listed among the top 10 e-commerce brands making waves across Africa.", logo: "BI" },
  { outlet: "Graphic Online", date: "November 2024", title: "Ghana's Furniture Industry Gets a Digital Makeover", excerpt: "Graphic Online covers our role in transforming how Ghanaians shop for home furniture.", logo: "GO" },
  { outlet: "Forbes Africa", date: "August 2024", title: "The Future of Home Décor is Online, and It's African", excerpt: "Forbes Africa highlights our growth story and the impact on local craftsmanship.", logo: "FA" },
  { outlet: "Pulse Ghana", date: "June 2024", title: "5,000 Happy Customers and Counting", excerpt: "A deep-dive feature on how we hit the 5,000 customer milestone in under 3 years.", logo: "PG" },
  { outlet: "Quartz Africa", date: "April 2024", title: "Sustainable Furniture Brands Leading the Way in West Africa", excerpt: "Our sustainability pledge earns recognition from Quartz Africa's editorial team.", logo: "QA" },
];

const awards = [
  { year: "2025", award: "Best African E-Commerce Platform", body: "Africa Digital Innovation Awards" },
  { year: "2024", award: "Top Furniture Retailer of the Year", body: "Ghana Business Awards" },
  { year: "2023", award: "Sustainability Excellence Award", body: "Green Business Africa" },
  { year: "2022", award: "Customer Experience Award", body: "Retail Excellence Ghana" },
];

export default function Press() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />

      {/* Hero */}
      <section className="page-shell pt-24 pb-14 text-center">
        <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-2">Press</p>
        <h1 className="text-3xl font-bold text-gray-900 leading-tight md:text-4xl mb-3">
          In the News
        </h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
          Here's what the press is saying about us. For media enquiries, reach us at{" "}
          <a href="mailto:press@furnitureshop.com" className="text-violet-500 hover:underline">press@furnitureshop.com</a>
        </p>
      </section>

      {/* Press Coverage */}
      <section className="page-shell pb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Press Coverage</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pressItems.map((item) => (
            <div key={item.title} className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 bg-violet-600 text-white text-xs font-extrabold rounded-xl flex items-center justify-center">
                  {item.logo}
                </span>
                <span className="text-xs text-gray-400">{item.date}</span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 leading-snug">{item.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed flex-1">{item.excerpt}</p>
              <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
                <span className="text-xs font-semibold text-violet-500">{item.outlet}</span>
                <button className="text-xs text-gray-400 hover:text-violet-600 transition-colors">Read More →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className="page-shell py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Awards & Recognition</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((award) => (
            <div key={award.award} className="bg-white rounded-2xl shadow-sm p-5 flex flex-col items-center text-center gap-2 hover:shadow-md transition-shadow">
              <span className="text-3xl">🏆</span>
              <span className="text-xs font-bold text-violet-500">{award.year}</span>
              <h3 className="text-sm font-bold text-gray-900">{award.award}</h3>
              <p className="text-xs text-gray-400">{award.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Press Kit */}
      <section className="page-shell py-12">
        <div className="bg-gray-900 rounded-3xl px-8 py-12 flex flex-col items-center text-center gap-4">
          <h2 className="text-2xl font-bold text-white">Download Our Press Kit</h2>
          <p className="text-sm text-gray-400 max-w-md">Logos, brand guidelines, product photos, and executive bios — everything you need for your story.</p>
          <button className="bg-violet-600 text-white text-sm font-semibold px-8 py-3 rounded-full hover:bg-violet-700 transition-colors">
            Download Press Kit
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
