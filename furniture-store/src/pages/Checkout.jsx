import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiEdit2, FiInfo } from "react-icons/fi";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/useCart";

const paymentMethods = [
  { id: "visa", label: "Visa", color: "bg-blue-600", text: "VISA" },
  { id: "mastercard", label: "Mastercard", color: "bg-red-500", text: "MC" },
  { id: "paypal", label: "PayPal", color: "bg-blue-400", text: "PP" },
  { id: "gpay", label: "G Pay", color: "bg-green-500", text: "G" },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const [selectedPayment, setSelectedPayment] = useState("visa");
  const [cashOnDelivery, setCashOnDelivery] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [form, setForm] = useState({ name: "", cardNumber: "", expiry: "", cvv: "" });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * 0.2;
  const deliveryFee = 24.0;
  const total = subtotal - discount + deliveryFee;

  const handleInput = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100">
      <Navbar />

      <div className="page-shell pt-24 pb-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-900 mb-1 md:text-3xl">Checkout</h1>
        <p className="text-xs text-gray-400 mb-6 flex items-center gap-1">
          <button onClick={() => navigate("/")} className="hover:text-violet-600 hover:underline transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => navigate("/cart")} className="hover:text-violet-600 hover:underline transition-colors">My Cart</button>
          <span>/</span>
          <span className="text-gray-600">Checkout</span>
        </p>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">

          {/* LEFT — Payment Form */}
          <div className="flex-1 flex flex-col gap-4">

            {/* Shipping Info */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-gray-800">Shipping Information</h2>
                <button className="flex items-center gap-1 text-xs text-violet-500 hover:text-violet-700 transition-colors">
                  <FiEdit2 size={12} /> Change Address
                </button>
              </div>
              <div className="text-xs text-gray-500 leading-relaxed">
                <p className="font-semibold text-gray-700">William M. Wood Teft</p>
                <p>Ghana, Tamale</p>
                <p>0175983128</p>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="text-sm font-bold text-gray-800 mb-3">Select Your Payment Card</h2>

              {/* Card Logos */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => { setSelectedPayment(method.id); setCashOnDelivery(false); }}
                    className={`px-3 py-1.5 rounded-lg text-white text-xs font-bold transition-all ${method.color} ${
                      selectedPayment === method.id && !cashOnDelivery
                        ? "ring-2 ring-offset-1 ring-violet-500 scale-105"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    {method.text}
                  </button>
                ))}

                {/* Cash on Delivery */}
                <label className="flex items-center gap-2 cursor-pointer ml-1">
                  <input
                    type="radio"
                    checked={cashOnDelivery}
                    onChange={() => { setCashOnDelivery(true); setSelectedPayment(""); }}
                    className="accent-violet-600"
                  />
                  <span className="text-xs text-gray-600 font-medium">Cash on Delivery</span>
                </label>
              </div>

              {/* Card Form */}
              {!cashOnDelivery && (
                <div className="flex flex-col gap-3">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Your Name</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleInput}
                      placeholder="Enter your full name"
                      className="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-violet-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Card Number</label>
                    <input
                      name="cardNumber"
                      value={form.cardNumber}
                      onChange={handleInput}
                      placeholder="Enter your card number"
                      maxLength={19}
                      className="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-violet-400 transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">Expire Date</label>
                      <input
                        name="expiry"
                        value={form.expiry}
                        onChange={handleInput}
                        placeholder="MM / YY"
                        className="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-violet-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        CVV <FiInfo size={11} className="text-gray-400" />
                      </label>
                      <input
                        name="cvv"
                        value={form.cvv}
                        onChange={handleInput}
                        placeholder="CVV"
                        maxLength={3}
                        className="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-violet-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Save card checkbox */}
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-violet-600 w-3.5 h-3.5" />
                    <span className="text-xs text-gray-500">Save this card for a faster checkout experience</span>
                  </label>
                </div>
              )}
            </div>

            {/* Promo Code */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 border border-gray-200 bg-white rounded-xl px-4 py-2.5 flex-1">
                <span className="text-xs text-gray-400">+</span>
                <input
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Add promo code"
                  className="text-sm outline-none w-full bg-transparent"
                />
              </div>
              <button className="bg-gray-900 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-violet-700 transition-colors">
                Apply
              </button>
            </div>

            {/* Confirm Pay Button */}
            <button className="w-full bg-gray-900 text-white text-sm font-semibold py-3.5 rounded-xl hover:bg-violet-700 transition-colors">
              Confirm your Pay
            </button>
          </div>

          {/* RIGHT — Order Preview */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="text-sm font-bold text-gray-800 mb-4">Order Preview</h2>

              {/* Table Header */}
              <div className="grid grid-cols-4 text-xs font-semibold text-gray-400 uppercase pb-2 border-b border-gray-100 mb-2">
                <span>Name</span>
                <span>Description</span>
                <span className="text-center">Quantity</span>
                <span className="text-right">Price</span>
              </div>

              {/* Items */}
              {cartItems.length === 0 ? (
                <p className="text-xs text-gray-400 py-4 text-center">No items in cart.</p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="grid grid-cols-4 items-center py-3 border-b border-gray-50 last:border-0 gap-1">
                    <div className="w-12 h-10 rounded-lg overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-xs text-gray-400 leading-tight line-clamp-2">
                      The Modern Soft Chair features a contemporary design.
                    </p>
                    <div className="flex items-center justify-center gap-1">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-5 h-5 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100">
                        <FiMinus size={9} />
                      </button>
                      <span className="text-xs font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-5 h-5 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100">
                        <FiPlus size={9} />
                      </button>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-400 transition-colors">
                        <FiTrash2 size={11} />
                      </button>
                    </div>
                  </div>
                ))
              )}

              {/* Total Summary */}
              <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-2">
                <div className="flex justify-between text-lg font-extrabold text-gray-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex flex-col gap-1.5 mt-1">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Discount (20%)</span>
                    <span className="text-red-400">-${discount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Delivery Fee</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}
