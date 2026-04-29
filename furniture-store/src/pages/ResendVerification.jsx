import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiMail } from "react-icons/fi";
import Logo from "../assets/icons/Logo.png";
import { authService } from "../services/authServices";

export default function ResendVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) { setError("Please enter your email address."); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Please enter a valid email."); return; }

    setLoading(true);
    try {
      const res = await authService.resendVerification(email);
      if (res.status === "success") {
        setSuccess(true);
      } else {
        setError(res.message || "Failed to resend verification email.");
      }
    } catch (err) {
        console.log(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <img src={Logo} alt="Logo" className="w-12 h-12 object-contain cursor-pointer" onClick={() => navigate("/")} />
        </div>

        <div className="bg-white rounded-3xl shadow-sm px-8 py-10">
          {success ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiMail size={28} className="text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Email Sent!</h2>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                A new verification link has been sent to <span className="font-semibold text-gray-700">{email}</span>.
              </p>
              <button onClick={() => navigate("/login")} className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors">
                Back to Login
              </button>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Resend Verification</h1>
              <p className="text-sm text-gray-500 mb-7">Enter your email and we'll send you a new verification link.</p>

              {error && (
                <div className="bg-red-50 text-red-500 text-xs font-medium px-4 py-3 rounded-xl mb-5">{error}</div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Email Address</label>
                  <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                    <FiMail size={16} className="text-gray-400 shrink-0" />
                    <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="john@example.com" className="flex-1 text-sm outline-none bg-transparent" />
                  </div>
                </div>
                <button type="submit" disabled={loading} className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? "Sending..." : "Resend Verification Email"}
                </button>
              </form>

              <p className="text-center text-xs text-gray-500 mt-6">
                <button onClick={() => navigate("/login")} className="text-violet-600 font-semibold hover:underline">← Back to Login</button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}