import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiLock, FiEye, FiEyeOff, FiCheckCircle } from "react-icons/fi";
import Logo from "../assets/icons/Logo.png";
import { authService } from "../services/authServices";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [form, setForm] = useState({ password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.password || !form.confirm) { setError("Please fill in all fields."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (!token) { setError("Invalid reset link. Please request a new one."); return; }

    setLoading(true);
    try {
      const res = await authService.resetPassword(token, form.password);
      if (res.status === "success") {
        setSuccess(true);
      } else {
        setError(res.message || "Failed to reset password.");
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
                <FiCheckCircle size={28} className="text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Password Reset!</h2>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                Your password has been reset successfully. You can now log in with your new password.
              </p>
              <button onClick={() => navigate("/login")} className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors">
                Go to Login
              </button>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Reset Password</h1>
              <p className="text-sm text-gray-500 mb-7">Enter your new password below.</p>

              {error && (
                <div className="bg-red-50 text-red-500 text-xs font-medium px-4 py-3 rounded-xl mb-5">{error}</div>
              )}

              {!token && (
                <div className="bg-yellow-50 text-yellow-600 text-xs font-medium px-4 py-3 rounded-xl mb-5">
                  Invalid or missing reset token. Please{" "}
                  <button onClick={() => navigate("/forgot-password")} className="underline">request a new reset link</button>.
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">New Password</label>
                  <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                    <FiLock size={16} className="text-gray-400 shrink-0" />
                    <input name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleInput} placeholder="Min. 6 characters" className="flex-1 text-sm outline-none bg-transparent" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-400 hover:text-gray-600">
                      {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Confirm New Password</label>
                  <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                    <FiLock size={16} className="text-gray-400 shrink-0" />
                    <input name="confirm" type={showPassword ? "text" : "password"} value={form.confirm} onChange={handleInput} placeholder="Re-enter new password" className="flex-1 text-sm outline-none bg-transparent" />
                  </div>
                </div>

                <button type="submit" disabled={loading || !token} className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? "Resetting..." : "Reset Password"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}