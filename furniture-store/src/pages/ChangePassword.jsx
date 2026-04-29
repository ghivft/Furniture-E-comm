import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiCheckCircle, FiEye, FiEyeOff, FiLock } from "react-icons/fi";
import Logo from "../assets/icons/Logo.png";
import { useAuth } from "../context/useAuth";
import { authService } from "../services/authServices";

export function ChangePasswordPanel() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswords, setShowPasswords] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setError("Please log in to change your password.");
    }
  }, [token]);

  const handleInput = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setError("Please log in to change your password.");
      return;
    }

    if (!form.currentPassword || !form.newPassword || !form.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (form.newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await authService.changePassword(
        form.currentPassword,
        form.newPassword
      );

      if (res.status === "success") {
        setSuccess(res.message || "Password changed successfully.");
        setForm({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      } else {
        setError(res.message || "Unable to change password.");
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm px-8 py-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-1">Change Password</h2>
      <p className="text-sm text-gray-500 mb-7">
        {user?.email
          ? `Update the password for ${user.email}.`
          : "Keep your account secure with a new password."}
      </p>

      {success && (
        <div className="bg-green-50 text-green-600 text-xs font-medium px-4 py-3 rounded-xl mb-5 flex items-start gap-2">
          <FiCheckCircle className="shrink-0 mt-0.5" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-500 text-xs font-medium px-4 py-3 rounded-xl mb-5">
          {error}
        </div>
      )}

      {!token ? (
        <button
          onClick={() => navigate("/login")}
          className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors"
        >
          Go to Login
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Current Password</label>
            <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
              <FiLock size={16} className="text-gray-400 shrink-0" />
              <input
                name="currentPassword"
                type={showPasswords ? "text" : "password"}
                value={form.currentPassword}
                onChange={handleInput}
                placeholder="Enter current password"
                className="flex-1 text-sm outline-none bg-transparent"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">New Password</label>
            <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
              <FiLock size={16} className="text-gray-400 shrink-0" />
              <input
                name="newPassword"
                type={showPasswords ? "text" : "password"}
                value={form.newPassword}
                onChange={handleInput}
                placeholder="Min. 6 characters"
                className="flex-1 text-sm outline-none bg-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPasswords((prev) => !prev)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showPasswords ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Confirm New Password</label>
            <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
              <FiLock size={16} className="text-gray-400 shrink-0" />
              <input
                name="confirmPassword"
                type={showPasswords ? "text" : "password"}
                value={form.confirmPassword}
                onChange={handleInput}
                placeholder="Re-enter new password"
                className="flex-1 text-sm outline-none bg-transparent"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Updating..." : "Change Password"}
          </button>
        </form>
      )}
    </div>
  );
}

export default function ChangePassword() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <img
            src={Logo}
            alt="Logo"
            className="w-12 h-12 object-contain cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>
        <ChangePasswordPanel />
      </div>
    </div>
  );
}
