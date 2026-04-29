import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiCheckCircle, FiXCircle, FiLoader } from "react-icons/fi";
import Logo from "../assets/icons/Logo.png";
import { authService } from "../services/authServices";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("No verification token found. Please check your email link.");
      return;
    }

    const verify = async () => {
      try {
        const res = await authService.verifyEmail(token);
        if (res.status === "success") {
          setStatus("success");
          setMessage("Your email has been verified successfully! You can now log in.");
        } else {
          setStatus("error");
          setMessage(res.message || "Verification failed. The link may have expired.");
        }
      } catch (err) {
        console.log(err);
        setStatus("error");
        setMessage("Something went wrong. Please try again.");
      }
    };

    verify();
  }, [token]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <img src={Logo} alt="Logo" className="w-12 h-12 object-contain cursor-pointer" onClick={() => navigate("/")} />
        </div>

        <div className="bg-white rounded-3xl shadow-sm px-8 py-12 text-center">
          {status === "loading" && (
            <>
              <div className="w-16 h-16 bg-violet-50 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <FiLoader size={28} className="text-violet-500 animate-spin" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Verifying your email...</h2>
              <p className="text-sm text-gray-500">Please wait a moment.</p>
            </>
          )}

          {status === "success" && (
            <>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle size={28} className="text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Email Verified!</h2>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">{message}</p>
              <button onClick={() => navigate("/login")} className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors">
                Go to Login
              </button>
            </>
          )}

          {status === "error" && (
            <>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiXCircle size={28} className="text-red-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Verification Failed</h2>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">{message}</p>
              <button onClick={() => navigate("/resend-verification")} className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors mb-3">
                Resend Verification Email
              </button>
              <button onClick={() => navigate("/login")} className="w-full border border-gray-200 text-gray-700 text-sm font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors">
                Back to Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}