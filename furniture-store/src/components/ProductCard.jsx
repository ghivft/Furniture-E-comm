// import { FiShoppingCart } from "react-icons/fi";
// import { FaStar } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// function StarRating({ rating }) {
//   return (
//     <div className="flex items-center gap-0.5">
//       {[1, 2, 3, 4, 5].map((star) => (
//         <FaStar key={star} size={10} className={star <= rating ? "text-yellow-400" : "text-gray-300"} />
//       ))}
//     </div>
//   );
// }

// export default function ProductCard({ product }) {
//   const navigate = useNavigate();
//   return (
//     <div
//       className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col cursor-pointer"
//       onClick={() => navigate(`/product/${product.id}`)}
//     >
//       <div className="w-full h-40 overflow-hidden bg-gray-50 sm:h-44">
//         <img
//           src={product.image}
//           alt={product.name}
//           className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
//         />
//       </div>
//       <div className="p-3 flex flex-col gap-1 flex-1">
//         <p className="text-sm font-semibold text-gray-800 leading-snug">{product.name}</p>
//         <StarRating rating={product.rating} />
//         <div className="flex items-center justify-between mt-auto pt-2">
//           <span className="text-sm font-bold text-gray-900">${product.price.toFixed(2)}</span>
//           <button
//             onClick={(e) => e.stopPropagation()}
//             className="flex items-center gap-1 bg-violet-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-violet-700 transition-colors"
//           >
//             <FiShoppingCart size={12} /> Add to
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



import { FiShoppingCart } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar key={star} size={10} className={star <= rating ? "text-yellow-400" : "text-gray-300"} />
      ))}
    </div>
  );
}

export default function ProductCard({ product, viewMode = "grid" }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  if (viewMode === "list") {
    return (
      <div
        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col sm:flex-row cursor-pointer"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <div className="w-full h-48 overflow-hidden bg-gray-50 sm:h-auto sm:w-48 md:w-56 shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-4 flex flex-col gap-2 flex-1">
          <p className="text-base font-semibold text-gray-800 leading-snug">{product.name}</p>
          <StarRating rating={product.rating} />
          <p className="text-sm text-gray-500 leading-relaxed">
            Discover a modern furniture piece designed to bring comfort, style, and character to your space.
          </p>
        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-[rgba(212,220,250,1)] px-3 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-[rgba(196,206,242,1)]"
          >
            <FiShoppingCart size={12} /> Add to
          </button>
        </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="w-full h-40 overflow-hidden bg-gray-50 sm:h-44">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-3 flex flex-col gap-1 flex-1">
        <p className="text-sm font-semibold text-gray-800 leading-snug">{product.name}</p>
        <StarRating rating={product.rating} />
        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm font-bold text-gray-900">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-[rgba(212,220,250,1)] px-3 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-[rgba(196,206,242,1)]"
          >
            <FiShoppingCart size={12} /> Add to
          </button>
        </div>
      </div>
    </div>
  );
}
