import { useNavigate } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/useCart";
import { products } from "../data/productsData";

export default function Cart() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * 0.2;
  const deliveryFee = 24.0;
  const total = subtotal - discount + deliveryFee;

  const youMayLike = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />

      <div className="page-shell pt-24 pb-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-900 mb-1 md:text-3xl">Your Shopping</h1>
        <p className="text-xs text-gray-400 mb-6">
          <button onClick={() => navigate("/")} className="hover:text-violet-600 hover:underline transition-colors">
            Home
          </button>
          {" / "}
          <span className="text-gray-600">My Cart</span>
        </p>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">

          {/* Cart Table */}
          <div className="flex-1">
            {cartItems.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
                <p className="text-gray-400 text-sm mb-4">Your cart is empty.</p>
                <button
                  onClick={() => navigate("/shop")}
                  className="bg-violet-600 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-violet-700 transition-colors"
                >
                  Shop Now
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-4 text-xs font-semibold text-gray-400 uppercase px-4 py-3 border-b border-gray-100">
                  <span>Name</span>
                  <span>Description</span>
                  <span className="text-center">Quantity</span>
                  <span className="text-right">Price</span>
                </div>

                {/* Cart Items */}
                {cartItems.map((item) => (
                  <div key={item.id} className="grid grid-cols-4 items-center px-4 py-4 border-b border-gray-50 last:border-0 gap-2">
                    {/* Name + Image */}
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-14 rounded-xl overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-xs font-semibold text-gray-800 hidden sm:block leading-snug">
                        {item.name}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 hidden sm:block">
                      The Modern Soft Chair features a contemporary blend of modern design and quality materials.
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <FiMinus size={10} />
                      </button>
                      <span className="text-xs font-semibold w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <FiPlus size={10} />
                      </button>
                    </div>

                    {/* Price + Delete */}
                    <div className="flex items-center justify-end gap-2">
                      <span className="text-sm font-bold text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-600 hover:text-red-400 transition-colors"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-72 shrink-0">
            <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3">
              <h2 className="text-base font-bold text-gray-900">Order Summary</h2>

              <div className="flex flex-col gap-2 text-sm border-b border-gray-100 pb-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold text-gray-800">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Discount (20%)</span>
                  <span className="font-semibold text-red-400">-${discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Delivery Fee</span>
                  <span className="font-semibold text-gray-800">${deliveryFee.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between text-sm font-bold text-gray-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button onClick={() => navigate("/checkout")} className="w-full bg-gradient-to-r from-violet-500 to-pink-500 text-white text-sm font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity mt-1">
                Go to Checkout
              </button>
              <button
                onClick={() => navigate("/shop")}
                className="w-full border border-gray-200 text-gray-700 text-sm font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>

        </div>

        {/* You May Like */}
        <div className="mt-14">
          <h2 className="text-xl font-bold text-gray-900 mb-5">You May Like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {youMayLike.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
