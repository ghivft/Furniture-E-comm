// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { products } from "../data/productsData";
// import ProductCard from "./ProductCard";

// const tabs = ["All Furniture", "Bedroom", "Living Room", "Home Office", "Dining Table", "More"];

// export default function StylishCollection() {
//   const [activeTab, setActiveTab] = useState("All Furniture");
//   const navigate = useNavigate();

//   const filtered =
//     activeTab === "All Furniture"
//       ? products
//       : products.filter((p) => p.category === activeTab);

//   const handleTabClick = (tab) => {
//     setActiveTab(tab);
//     navigate(`/shop?category=${encodeURIComponent(tab)}`);
//   };

//   return (
//     <section className="px-4 py-12 bg-gradient-to-br from-white via-purple-50 to-pink-100 md:px-8 lg:px-12">
//       <div className="mb-6 max-w-xl">
//         <h2 className="text-2xl font-bold text-gray-900 leading-tight md:text-3xl">
//           Stylish Collection of{" "}
//           <span className="relative inline-block">
//             Furniture
//             <svg className="absolute -top-3 -right-6 w-10 h-6 text-violet-400" viewBox="0 0 40 20" fill="none">
//               <path d="M2 18 C10 2, 30 2, 38 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
//             </svg>
//           </span>
//         </h2>
//         <p className="text-gray-500 text-sm mt-2 leading-relaxed">
//           Stay updated with our information and engaging blog posts about modern Furniture and Fashion on the industry
//         </p>
//       </div>

//       <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => handleTabClick(tab)}
//             className={`whitespace-nowrap text-sm font-medium px-4 py-2 rounded-full border transition-all duration-200 ${
//               activeTab === tab
//                 ? "bg-gray-900 text-white border-gray-900"
//                 : "bg-white text-gray-700 border-gray-200 hover:border-violet-400 hover:text-violet-600"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 md:gap-4">
//         {filtered.map((product) => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </section>
//   );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { products } from "../data/productsData";
import ProductCard from "./ProductCard";
import curveLine from "../assets/images/curve-line.png";

const tabs = ["All Furniture", "Bedroom", "Living Room", "Home Office", "Dining Table", "Coffee Tables", "More"];

export default function StylishCollection() {
  const [activeTab, setActiveTab] = useState("All Furniture");
  const navigate = useNavigate();

  const filtered =
    activeTab === "All Furniture"
      ? products
      : products.filter((p) => p.category === activeTab);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    navigate(`/shop?category=${encodeURIComponent(tab)}`);
  };

  return (
    <section className="bg-gradient-to-br from-purple-100 via-white to-pink-200">
      <div className="section-shell">
      <div className="mb-6 max-w-xl">
        <h2 className="text-2xl font-bold text-gray-900 leading-tight md:text-3xl">
          Stylish Collection of{" "}
          <span className="relative inline-block">
            
             <img src={curveLine} alt="" className="absolute -top-17 left-0 w-full" />
             Furniture
          </span>
        </h2>
        <p className="text-gray-500 text-sm mt-2 leading-relaxed">
          Stay updated with our information and engaging blog posts about modern Furniture and Fashion on the industry
        </p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={`whitespace-nowrap text-sm font-medium px-4 py-2 rounded-full border transition-all duration-200 ${
              tab === "All Furniture"
                ? activeTab === tab
                ? "bg-gray-900 text-white border-gray-900"
                : "bg-white text-gray-700 border-gray-200 hover:border-violet-400 hover:text-violet-600"
                : activeTab === tab
                  ? "bg-[rgba(212,220,250,1)] text-gray-900 border-[rgba(212,220,250,1)]"
                  : "bg-[rgba(212,220,250,1)] text-gray-700 border-[rgba(212,220,250,1)] hover:text-violet-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 md:gap-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      </div>
    </section>
  );
}
