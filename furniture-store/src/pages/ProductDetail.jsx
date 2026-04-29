// import { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { FaStar } from "react-icons/fa";
// import { FiMinus, FiPlus, FiShare2, FiHeart, FiArrowLeft } from "react-icons/fi";
// import { TbTruck, TbShieldCheck, TbRefresh } from "react-icons/tb";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import ProductCard from "../components/ProductCard";
// import { products } from "../data/productsData";
// import { useCart } from "../context/useCart";

// const galleryImages = [
//   "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
//   "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80",
//   "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80",
//   "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",
// ];

// const tabContent = {
//   "Product Info": "The Modern Soft Chair features a contemporary blend of modern design and quality materials. Fitted to adapt form, this chair is perfect for any living room or office setting. Built with premium hardwood frame and high-density foam cushioning for lasting comfort.",
//   "Product Description": "Dimensions: W 85cm x D 90cm x H 95cm. Weight: 18kg. Material: Premium fabric upholstery with solid hardwood legs. Available in multiple colors. Assembly required. Suitable for indoor use only.",
//   "Feedback": "Our customers love this chair! Average rating 4.2/5 from 213 reviews. Most praised for its comfort, style, and build quality.",
// };

// function StarRating({ rating, count }) {
//   return (
//     <div className="flex items-center gap-1">
//       {[1, 2, 3, 4, 5].map((star) => (
//         <FaStar key={star} size={13} className={star <= rating ? "text-yellow-400" : "text-gray-300"} />
//       ))}
//       {count && <span className="text-xs text-gray-400 ml-1">({count} Reviews)</span>}
//     </div>
//   );
// }

// export default function ProductDetail() {
//   const { id } = useParams();
//   const { addTocart} = useCart();
//   const navigate = useNavigate();
//   const product = products.find((p) => p.id === Number(id)) || products[1];
//   const [mainImage, setMainImage] = useState(galleryImages[0]);
//   const [quantity, setQuantity] = useState(1);
//   const [activeTab, setActiveTab] = useState("Product Info");
//   const similarItems = products.filter((p) => p.id !== product.id).slice(0, 4);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
//       <Navbar />
//       <div className="px-4 py-6 md:px-8 lg:px-12">
//         <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
//           <button onClick={() => navigate("/")} className="hover:text-violet-600">Home</button>
//           <span>/</span>
//           <button onClick={() => navigate("/shop")} className="hover:text-violet-600">List of Products</button>
//           <span>/</span>
//           <span className="text-gray-700 font-medium">{product.name}</span>
//         </div>

//         <div className="flex items-center gap-3 mb-5">
//           <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-xs text-gray-500 hover:text-violet-600">
//             <FiArrowLeft size={14} /> Back
//           </button>
//           <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-violet-600 ml-auto"><FiHeart size={14} /> Save</button>
//           <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-violet-600"><FiShare2 size={14} /> Share</button>
//         </div>

//         <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
//           <div className="flex flex-col gap-3 lg:flex-row-reverse lg:flex-1">
//             <div className="w-full rounded-2xl overflow-hidden h-72 sm:h-80 lg:h-[420px] bg-white shadow-sm">
//               <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
//             </div>
//             <div className="flex flex-row gap-2 lg:flex-col lg:w-20">
//               {galleryImages.map((img, i) => (
//                 <button key={i} onClick={() => setMainImage(img)} className={`rounded-xl overflow-hidden border-2 transition-all shrink-0 w-16 h-16 lg:w-full lg:h-16 ${mainImage === img ? "border-violet-500" : "border-transparent"}`}>
//                   <img src={img} alt={`thumb-${i}`} className="w-full h-full object-cover" />
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className="flex-1 flex flex-col gap-4">
//             <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">{product.name}</h1>
//             <p className="text-xs text-gray-400 leading-relaxed">The Modern Soft Chair features a contemporary blend of modern design and quality materials fitted to adapt form.</p>
//             <div className="flex items-center gap-3">
//               <span className="text-2xl font-extrabold text-gray-900">${(product.price + 10.99).toFixed(2)}</span>
//               <span className="text-sm text-gray-400 line-through">${(product.price + 20).toFixed(2)}</span>
//             </div>
//             <div className="flex items-center gap-3 flex-wrap">
//               <StarRating rating={4} count={213} />
//               <span className="text-xs bg-yellow-100 text-yellow-700 font-semibold px-2 py-0.5 rounded-full">Gold 572</span>
//               <span className="text-xs bg-green-100 text-green-600 font-semibold px-2 py-0.5 rounded-full">In Stock</span>
//             </div>
//             <div className="flex items-center gap-4 py-3 border-y border-gray-100">
//               {[{ icon: <TbTruck size={22} />, label: "Free Delivery" }, { icon: <TbShieldCheck size={22} />, label: "Safe Delivery" }, { icon: <TbRefresh size={22} />, label: "Service Guarantee" }].map((item) => (
//                 <div key={item.label} className="flex flex-col items-center gap-1 flex-1">
//                   <div className="w-10 h-10 rounded-full bg-violet-50 flex items-center justify-center text-violet-600">{item.icon}</div>
//                   <span className="text-xs text-gray-500 text-center">{item.label}</span>
//                 </div>
//               ))}
//             </div>
//             <div className="flex items-center gap-3">
//               <span className="text-sm font-medium text-gray-700">Quantity</span>
//               <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
//                 <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="px-3 py-2 text-gray-600 hover:bg-gray-100"><FiMinus size={14} /></button>
//                 <span className="px-4 py-2 text-sm font-semibold text-gray-900 border-x border-gray-200">{quantity}</span>
//                 <button onClick={() => setQuantity((q) => q + 1)} className="px-3 py-2 text-gray-600 hover:bg-gray-100"><FiPlus size={14} /></button>
//               </div>
//             </div>
//             <div className="flex gap-3">
//               <button 
//               onClick={() => { addTocart(product); navigate("/cart");}}
//               className="flex-1 bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors">Add To Cart</button>
//               <button 
//               onClick={() => { addTocart(product); navigate("/checkout");}}
//               className="flex-1 border border-gray-900 text-gray-900 text-sm font-semibold py-3 rounded-xl hover:bg-gray-900 hover:text-white transition-all">Buy Now</button>
//             </div>
//           </div>
//         </div>

//         <div className="mt-10">
//           <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto scrollbar-hide">
//             {Object.keys(tabContent).map((tab) => (
//               <button key={tab} onClick={() => setActiveTab(tab)} className={`whitespace-nowrap text-sm font-medium px-4 py-2.5 border-b-2 transition-all ${activeTab === tab ? "border-violet-600 text-violet-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}>
//                 {tab}
//               </button>
//             ))}
//           </div>
//           <div className="py-5">
//             <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">{tabContent[activeTab]}</p>
//           </div>
//         </div>

//         <div className="mt-10">
//           <h2 className="text-xl font-bold text-gray-900 mb-5">Frequently Bought Together</h2>
//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
//             {similarItems.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }



import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FiMinus, FiPlus, FiShare2, FiHeart, FiArrowLeft } from "react-icons/fi";
import { TbTruck, TbShieldCheck, TbRefresh } from "react-icons/tb";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products } from "../data/productsData";
import { useCart } from "../context/useCart";

const SAVED_PRODUCTS_KEY = "savedProducts";
const galleryImages = [
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
  "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80",
  "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",
];

const tabContent = {
  "Product Info": "The Modern Soft Chair features a contemporary blend of modern design and quality materials. Fitted to adapt form, this chair is perfect for any living room or office setting. Built with premium hardwood frame and high-density foam cushioning for lasting comfort.",
  "Product Description": "Dimensions: W 85cm x D 90cm x H 95cm. Weight: 18kg. Material: Premium fabric upholstery with solid hardwood legs. Available in multiple colors. Assembly required. Suitable for indoor use only.",
  "Feedback": "Our customers love this chair! Average rating 4.2/5 from 213 reviews. Most praised for its comfort, style, and build quality.",
};

function StarRating({ rating, count }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar key={star} size={13} className={star <= rating ? "text-yellow-400" : "text-gray-300"} />
      ))}
      {count && <span className="text-xs text-gray-400 ml-1">({count} Reviews)</span>}
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === Number(id)) || products[1];
  const [mainImage, setMainImage] = useState(galleryImages[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Product Info");
  const [savedProducts, setSavedProducts] = useState(() => {
    try {
      const stored = localStorage.getItem(SAVED_PRODUCTS_KEY);
      const parsed = stored ? JSON.parse(stored) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const similarItems = products.filter((p) => p.id !== product.id).slice(0, 4);
  const isSaved = savedProducts.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate("/cart");
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate("/checkout");
  };

  const handleToggleSave = () => {
    const nextSavedProducts = isSaved
      ? savedProducts.filter((item) => item.id !== product.id)
      : [...savedProducts, product];

    setSavedProducts(nextSavedProducts);
    localStorage.setItem(SAVED_PRODUCTS_KEY, JSON.stringify(nextSavedProducts));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />
      <div className="page-shell pt-24 pb-6">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
          <button onClick={() => navigate("/")} className="hover:text-violet-600">Home</button>
          <span>/</span>
          <button onClick={() => navigate("/shop")} className="hover:text-violet-600">List of Products</button>
          <span>/</span>
          <span className="text-gray-700 font-medium">{product.name}</span>
        </div>

        {/* Back + Actions */}
        <div className="flex items-center gap-3 mb-5">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-xs text-gray-500 hover:text-violet-600">
            <FiArrowLeft size={14} /> Back
          </button>
          <button
            onClick={handleToggleSave}
            className={`ml-auto flex items-center gap-1 text-xs transition-colors ${
              isSaved ? "text-violet-600" : "text-gray-500 hover:text-violet-600"
            }`}
          >
            <FiHeart size={14} /> Save
          </button>
          <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-violet-600">
            <FiShare2 size={14} /> Share
          </button>
        </div>

        {/* Product Layout */}
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-16 xl:gap-20">

          {/* Image Gallery */}
          <div className="flex flex-col gap-3 lg:flex-row-reverse lg:flex-1">
            <div className="w-full rounded-2xl overflow-hidden h-72 sm:h-80 lg:h-[420px] bg-white shadow-sm">
              <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-row gap-2 lg:flex-col lg:w-28 lg:h-[420px] lg:justify-between">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={`rounded-xl overflow-hidden border-2 transition-all shrink-0 w-16 h-16 lg:w-full lg:h-[96px] ${mainImage === img ? "border-violet-500" : "border-transparent"}`}
                >
                  <img src={img} alt={`thumb-${i}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <div className="mx-auto flex max-w-md flex-col gap-5 lg:mx-0">
              <div className="space-y-3">
                <h1 className="text-[30px] font-bold leading-tight text-slate-950 md:text-[34px]">{product.name}</h1>
                <p className="max-w-sm text-[12px] leading-5 text-slate-400">
                  The Modern Soft Chair boasts a harmonious blend of modern design and plush comfort, with its sleek lines,
                </p>
              </div>

              <div className="flex items-end gap-3">
                <span className="text-[42px] font-extrabold leading-none text-slate-950">${(product.price - 1.01).toFixed(2)}</span>
                <span className="pb-1 text-sm font-medium text-slate-400 line-through">${(product.price + 9.99).toFixed(2)}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <StarRating rating={4} count={150} />
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-500">Sold 100</span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-medium text-emerald-600">In Stock</span>
              </div>

              <div className="flex items-center gap-2">
                {["#d8b598", "#b9d1f2", "#c9b8e8", "#d9d9d9"].map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Select color ${color}`}
                    className="h-7 w-7 rounded-full border-2 border-white shadow-sm transition-transform hover:scale-105"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: <TbTruck size={19} />, label: "Free Delivery" },
                  { icon: <TbRefresh size={19} />, label: "Free Delivery" },
                  { icon: <TbShieldCheck size={19} />, label: "Secure Transaction" },
                ].map((item) => (
                  <div key={item.label + String(item.icon.type)} className="rounded-xl bg-white px-3 py-4 text-center shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
                    <div className="mb-2 flex justify-center text-orange-300">{item.icon}</div>
                    <span className="block text-[11px] font-medium leading-4 text-slate-400">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <div className="inline-flex items-center border border-slate-200 bg-white">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-slate-300 transition-colors hover:bg-slate-50 hover:text-slate-500"
                  >
                    <FiMinus size={14} />
                  </button>
                  <span className="border-x border-slate-200 px-5 py-2 text-sm font-medium text-slate-500">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-slate-300 transition-colors hover:bg-slate-50 hover:text-slate-500"
                  >
                    <FiPlus size={14} />
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-black px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-900"
                >
                  Add To Card
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 border border-slate-500 bg-transparent px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-10">
          <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto scrollbar-hide">
            {Object.keys(tabContent).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap text-sm font-medium px-4 py-2.5 border-b-2 transition-all ${
                  activeTab === tab ? "border-violet-600 text-violet-600" : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="py-5">
            <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">{tabContent[activeTab]}</p>
          </div>
        </div>

        {/* Frequently Bought Together */}
        <div className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-5">Frequently Bought Together</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {similarItems.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}
