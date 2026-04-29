import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff, FiLock, FiMail, FiShield } from "react-icons/fi";
import { FaFacebookF, FaGoogle } from "react-icons/fa";
import Logo from "../assets/icons/Logo.png";
import { useAuth } from "../context/useAuth";
import { authService } from "../services/authServices";

function getTwoFactorPayload(payload) {
  const data = payload?.data || {};
  const token =
    data.two_factor_token ||
    data.twoFactorToken ||
    payload?.two_factor_token ||
    payload?.twoFactorToken;
  const user = data.user || payload?.user || {};
  const requiresTwoFactor =
    Boolean(token) ||
    data.requires_2fa === true ||
    data.requiresTwoFactor === true ||
    payload?.requires_2fa === true ||
    payload?.requiresTwoFactor === true;

  if (!requiresTwoFactor) {
    return null;
  }

  return {
    token,
    userId: user.id || data.user_id || payload?.user_id || null,
    deliveryMethod:
      data.method || data.delivery_method || data.two_factor_method || "email",
  };
}

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [twoFactorState, setTwoFactorState] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);

  const handleInput = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
    setMessage("");
    setNeedsVerification(false);
  };

  const completeLogin = (payload) => {
    if (payload?.status === "success" && payload?.data?.user && payload?.data?.tokens) {
      login(payload.data.user, payload.data.tokens);
      navigate("/");
      return true;
    }

    return false;
  };

  const beginTwoFactor = async (payload) => {
    const nextState = getTwoFactorPayload(payload);

    if (!nextState?.token) {
      setError(payload?.message || "Two-factor authentication is required.");
      return;
    }

    setTwoFactorState(nextState);
    setTwoFactorCode("");
    setError("");
    setNeedsVerification(false);

    if (nextState.userId && nextState.deliveryMethod === "email") {
      try {
        const res = await authService.sendTwoFactorCode(nextState.userId);
        setMessage(res.message || "Verification code sent to your email.");
      } catch (err) {
        setMessage(
          err.message || "We could not resend the verification code automatically."
        );
      }
      return;
    }

    setMessage("Enter your authentication code to continue.");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Please enter a valid email.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const res = await authService.login({
        email: form.email,
        password: form.password,
      });

      if (res?.data?.user?.status === "pending_verification") {
        setNeedsVerification(true);
      }

      if (getTwoFactorPayload(res)) {
        await beginTwoFactor(res);
        return;
      }

      if (completeLogin(res)) {
        return;
      }

      setError(res?.errors?.[0]?.message || res?.message || "Login failed.");
    } catch (err) {
      const payload = err.payload;

      if (payload?.data?.user?.status === "pending_verification") {
        setNeedsVerification(true);
      }

      if (getTwoFactorPayload(payload)) {
        await beginTwoFactor(payload);
      } else {
        setError(err.message || "Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleTwoFactorSubmit = async (e) => {
    e.preventDefault();

    if (!twoFactorCode.trim()) {
      setError("Enter the verification code.");
      return;
    }

    if (!twoFactorState?.token) {
      setError("Your verification session has expired. Please sign in again.");
      setTwoFactorState(null);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await authService.verifyTwoFactor(
        twoFactorState.token,
        twoFactorCode.trim()
      );

      if (!completeLogin(res)) {
        setError(res.message || "Unable to verify your code.");
      }
    } catch (err) {
      setError(err.message || "Unable to verify your code.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!twoFactorState?.userId) {
      setError("We could not find your user details. Please sign in again.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await authService.sendTwoFactorCode(twoFactorState.userId);
      setMessage(res.message || "Verification code sent to your email.");
    } catch (err) {
      setError(err.message || "Unable to send a new verification code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <img
            src={Logo}
            alt="Logo"
            className="w-12 h-12 object-contain cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>

        <div className="bg-white rounded-3xl shadow-sm px-8 py-10">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            {twoFactorState ? "Verify your sign in" : "Welcome back"}
          </h1>
          <p className="text-sm text-gray-500 mb-7">
            {twoFactorState
              ? "Enter the authentication code to complete your login."
              : "Sign in to your account to continue"}
          </p>

          {message && (
            <div className="bg-blue-50 text-blue-600 text-xs font-medium px-4 py-3 rounded-xl mb-4">
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-500 text-xs font-medium px-4 py-3 rounded-xl mb-4">
              {error}
              {needsVerification && (
                <button
                  onClick={() =>
                    navigate("/resend-verification", { state: { email: form.email } })
                  }
                  className="block mt-2 text-violet-500 hover:underline"
                >
                  Resend verification email
                </button>
              )}
            </div>
          )}

          {twoFactorState ? (
            <form onSubmit={handleTwoFactorSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Verification Code</label>
                <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                  <FiShield size={16} className="text-gray-400 shrink-0" />
                  <input
                    value={twoFactorCode}
                    onChange={(e) => {
                      setTwoFactorCode(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your code"
                    className="flex-1 text-sm outline-none bg-transparent"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Verifying..." : "Verify and Sign In"}
              </button>

              <button
                type="button"
                onClick={handleResendCode}
                disabled={loading || !twoFactorState?.userId}
                className="text-sm font-medium text-violet-600 hover:underline disabled:text-gray-400 disabled:no-underline"
              >
                Resend code
              </button>

              <button
                type="button"
                onClick={() => {
                  setTwoFactorState(null);
                  setTwoFactorCode("");
                  setMessage("");
                  setError("");
                }}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Use a different account
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Email Address</label>
                <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                  <FiMail size={16} className="text-gray-400 shrink-0" />
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleInput}
                    placeholder="john@example.com"
                    className="flex-1 text-sm outline-none bg-transparent"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs text-gray-500">Password</label>
                  <button
                    type="button"
                    onClick={() => navigate("/forgot-password")}
                    className="text-xs text-violet-500 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                  <FiLock size={16} className="text-gray-400 shrink-0" />
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={handleInput}
                    placeholder="Enter your password"
                    className="flex-1 text-sm outline-none bg-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          )}

          {!twoFactorState && (
            <>
              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-gray-100" />
                <span className="text-xs text-gray-400">or continue with</span>
                <div className="flex-1 h-px bg-gray-100" />
              </div>

              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  <FaGoogle size={15} className="text-red-500" /> Google
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  <FaFacebookF size={15} className="text-blue-600" /> Facebook
                </button>
              </div>

              <p className="text-center text-xs text-gray-500 mt-6">
                Don't have an account?{" "}
                <button
                  onClick={() => navigate("/register")}
                  className="text-violet-600 font-semibold hover:underline"
                >
                  Sign up
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
