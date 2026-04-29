// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FiMail, FiLock, FiEye, FiEyeOff, FiUser } from "react-icons/fi";
// import { FaGoogle, FaFacebookF } from "react-icons/fa";

// export default function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleInput = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setError("");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!form.name || !form.email || !form.password || !form.confirm) {
//       setError("Please fill in all fields.");
//       return;
//     }
//     if (!/\S+@\S+\.\S+/.test(form.email)) {
//       setError("Please enter a valid email address.");
//       return;
//     }
//     if (form.password.length < 6) {
//       setError("Password must be at least 6 characters.");
//       return;
//     }
//     if (form.password !== form.confirm) {
//       setError("Passwords do not match.");
//       return;
//     }

//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       navigate("/");
//     }, 1500);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100 flex items-center justify-center px-4 py-10">
//       <div className="w-full max-w-md">

//         {/* Logo */}
//         <div className="flex justify-center mb-6">
//           <div
//             className="w-10 h-10 bg-violet-600 rounded-full flex items-center justify-center text-white font-bold text-lg cursor-pointer"
//             onClick={() => navigate("/")}
//           >
//             S
//           </div>
//         </div>

//         {/* Card */}
//         <div className="bg-white rounded-3xl shadow-sm px-8 py-10">
//           <h1 className="text-2xl font-bold text-gray-900 mb-1">Create an account</h1>
//           <p className="text-sm text-gray-500 mb-7">Join us and start shopping today</p>

//           {/* Error */}
//           {error && (
//             <div className="bg-red-50 text-red-500 text-xs font-medium px-4 py-3 rounded-xl mb-5">
//               {error}
//             </div>
//           )}

//           {/* Form */}
//           <form onSubmit={handleSubmit} className="flex flex-col gap-4">

//             {/* Name */}
//             <div>
//               <label className="text-xs text-gray-500 mb-1 block">Full Name</label>
//               <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
//                 <FiUser size={16} className="text-gray-400 shrink-0" />
//                 <input
//                   name="name"
//                   value={form.name}
//                   onChange={handleInput}
//                   placeholder="John Doe"
//                   className="flex-1 text-sm outline-none bg-transparent"
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div>
//               <label className="text-xs text-gray-500 mb-1 block">Email Address</label>
//               <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
//                 <FiMail size={16} className="text-gray-400 shrink-0" />
//                 <input
//                   name="email"
//                   type="email"
//                   value={form.email}
//                   onChange={handleInput}
//                   placeholder="john@example.com"
//                   className="flex-1 text-sm outline-none bg-transparent"
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label className="text-xs text-gray-500 mb-1 block">Password</label>
//               <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
//                 <FiLock size={16} className="text-gray-400 shrink-0" />
//                 <input
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   value={form.password}
//                   onChange={handleInput}
//                   placeholder="Min. 6 characters"
//                   className="flex-1 text-sm outline-none bg-transparent"
//                 />
//                 <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-400 hover:text-gray-600">
//                   {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
//                 </button>
//               </div>
//             </div>

//             {/* Confirm Password */}
//             <div>
//               <label className="text-xs text-gray-500 mb-1 block">Confirm Password</label>
//               <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
//                 <FiLock size={16} className="text-gray-400 shrink-0" />
//                 <input
//                   name="confirm"
//                   type={showPassword ? "text" : "password"}
//                   value={form.confirm}
//                   onChange={handleInput}
//                   placeholder="Re-enter your password"
//                   className="flex-1 text-sm outline-none bg-transparent"
//                 />
//               </div>
//             </div>

//             {/* Submit */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
//             >
//               {loading ? "Creating account..." : "Create Account"}
//             </button>
//           </form>

//           {/* Divider */}
//           <div className="flex items-center gap-3 my-5">
//             <div className="flex-1 h-px bg-gray-100" />
//             <span className="text-xs text-gray-400">or sign up with</span>
//             <div className="flex-1 h-px bg-gray-100" />
//           </div>

//           {/* Social */}
//           <div className="flex gap-3">
//             <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
//               <FaGoogle size={15} className="text-red-500" /> Google
//             </button>
//             <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
//               <FaFacebookF size={15} className="text-blue-600" /> Facebook
//             </button>
//           </div>

//           {/* Sign In */}
//           <p className="text-center text-xs text-gray-500 mt-6">
//             Already have an account?{" "}
//             <button onClick={() => navigate("/login")} className="text-violet-600 font-semibold hover:underline">
//               Sign in
//             </button>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FiMail, FiLock, FiEye, FiEyeOff, FiUser } from "react-icons/fi";
// import { FaGoogle, FaFacebookF } from "react-icons/fa";
// import Logo from "../assets/icons/Logo.png";

// export default function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleInput = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setError("");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!form.name || !form.email || !form.password || !form.confirm) { setError("Please fill in all fields."); return; }
//     if (!/\S+@\S+\.\S+/.test(form.email)) { setError("Please enter a valid email address."); return; }
//     if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
//     if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
//     setLoading(true);
//     setTimeout(() => { setLoading(false); navigate("/"); }, 1500);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100 flex items-center justify-center px-4 py-10">
//       <div className="w-full max-w-md">

//         {/* Logo */}
//         <div className="flex justify-center mb-6">
//           <img
//             src={Logo}
//             alt="Logo"
//             className="w-12 h-12 object-contain cursor-pointer"
//             onClick={() => navigate("/")}
//           />
//         </div>

//         <div className="bg-white rounded-3xl shadow-sm px-8 py-10">
//           <h1 className="text-2xl font-bold text-gray-900 mb-1">Create an account</h1>
//           <p className="text-sm text-gray-500 mb-7">Join us and start shopping today</p>

//           {error && (
//             <div className="bg-red-50 text-red-500 text-xs font-medium px-4 py-3 rounded-xl mb-5">{error}</div>
//           )}

//           <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//             <div>
//               <label className="text-xs text-gray-500 mb-1 block">Full Name</label>
//               <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
//                 <FiUser size={16} className="text-gray-400 shrink-0" />
//                 <input name="name" value={form.name} onChange={handleInput} placeholder="John Doe" className="flex-1 text-sm outline-none bg-transparent" />
//               </div>
//             </div>

//             <div>
//               <label className="text-xs text-gray-500 mb-1 block">Email Address</label>
//               <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
//                 <FiMail size={16} className="text-gray-400 shrink-0" />
//                 <input name="email" type="email" value={form.email} onChange={handleInput} placeholder="john@example.com" className="flex-1 text-sm outline-none bg-transparent" />
//               </div>
//             </div>

//             <div>
//               <label className="text-xs text-gray-500 mb-1 block">Password</label>
//               <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
//                 <FiLock size={16} className="text-gray-400 shrink-0" />
//                 <input name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleInput} placeholder="Min. 6 characters" className="flex-1 text-sm outline-none bg-transparent" />
//                 <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-400 hover:text-gray-600">
//                   {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
//                 </button>
//               </div>
//             </div>

//             <div>
//               <label className="text-xs text-gray-500 mb-1 block">Confirm Password</label>
//               <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
//                 <FiLock size={16} className="text-gray-400 shrink-0" />
//                 <input name="confirm" type={showPassword ? "text" : "password"} value={form.confirm} onChange={handleInput} placeholder="Re-enter your password" className="flex-1 text-sm outline-none bg-transparent" />
//               </div>
//             </div>

//             <button type="submit" disabled={loading} className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
//               {loading ? "Creating account..." : "Create Account"}
//             </button>
//           </form>

//           <div className="flex items-center gap-3 my-5">
//             <div className="flex-1 h-px bg-gray-100" />
//             <span className="text-xs text-gray-400">or sign up with</span>
//             <div className="flex-1 h-px bg-gray-100" />
//           </div>

//           <div className="flex gap-3">
//             <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
//               <FaGoogle size={15} className="text-red-500" /> Google
//             </button>
//             <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
//               <FaFacebookF size={15} className="text-blue-600" /> Facebook
//             </button>
//           </div>

//           <p className="text-center text-xs text-gray-500 mt-6">
//             Already have an account?{" "}
//             <button onClick={() => navigate("/login")} className="text-violet-600 font-semibold hover:underline">Sign in</button>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }





import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiPhone } from "react-icons/fi";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import Logo from "../assets/icons/Logo.png";
import { authService } from "../services/authServices";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", password: "", confirm: "", phone: "", countryCode: "NG"
  });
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
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("Please fill in all required fields."); return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Please enter a valid email address."); return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters."); return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match."); return;
    }

    setLoading(true);
    try {
      const res = await authService.register({
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        country_code: form.countryCode,
      });

      if (res.status === "success") {
        setSuccess(true);
      } else {
        const msg = res.errors?.[0]?.message || res.message || "Registration failed.";
        setError(msg);
      }
    } catch (err) {
      console.log(err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Success state — tell user to check email
  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-sm px-8 py-12 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiMail size={28} className="text-green-500" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Check your email!</h2>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            We've sent a verification link to <span className="font-semibold text-gray-700">{form.email}</span>. 
            Please check your inbox and click the link to activate your account.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors"
          >
            Go to Login
          </button>
          <p className="text-xs text-gray-400 mt-4">
            Didn't receive the email?{" "}
            <button
              onClick={() => navigate("/resend-verification", { state: { email: form.email } })}
              className="text-violet-500 hover:underline"
            >
              Resend it
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <img src={Logo} alt="Logo" className="w-12 h-12 object-contain cursor-pointer" onClick={() => navigate("/")} />
        </div>

        <div className="bg-white rounded-3xl shadow-sm px-8 py-10">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Create an account</h1>
          <p className="text-sm text-gray-500 mb-7">Join us and start shopping today</p>

          {error && (
            <div className="bg-red-50 text-red-500 text-xs font-medium px-4 py-3 rounded-xl mb-5">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Name */}
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Full Name *</label>
              <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                <FiUser size={16} className="text-gray-400 shrink-0" />
                <input name="name" value={form.name} onChange={handleInput} placeholder="John Doe" className="flex-1 text-sm outline-none bg-transparent" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Email Address *</label>
              <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                <FiMail size={16} className="text-gray-400 shrink-0" />
                <input name="email" type="email" value={form.email} onChange={handleInput} placeholder="john@example.com" className="flex-1 text-sm outline-none bg-transparent" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Phone Number</label>
              <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                <FiPhone size={16} className="text-gray-400 shrink-0" />
                <input name="phone" value={form.phone} onChange={handleInput} placeholder="+2348012345678" className="flex-1 text-sm outline-none bg-transparent" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Password *</label>
              <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                <FiLock size={16} className="text-gray-400 shrink-0" />
                <input name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleInput} placeholder="Min. 6 characters" className="flex-1 text-sm outline-none bg-transparent" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-400 hover:text-gray-600">
                  {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Confirm Password *</label>
              <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2.5 gap-2 focus-within:border-violet-400 transition-colors">
                <FiLock size={16} className="text-gray-400 shrink-0" />
                <input name="confirm" type={showPassword ? "text" : "password"} value={form.confirm} onChange={handleInput} placeholder="Re-enter your password" className="flex-1 text-sm outline-none bg-transparent" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-400">or sign up with</span>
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
            Already have an account?{" "}
            <button onClick={() => navigate("/login")} className="text-violet-600 font-semibold hover:underline">Sign in</button>
          </p>
        </div>
      </div>
    </div>
  );
}
