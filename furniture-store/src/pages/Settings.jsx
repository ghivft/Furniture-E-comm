import { useNavigate } from "react-router-dom";
import { FiLock, FiShield, FiUser } from "react-icons/fi";
import Logo from "../assets/icons/Logo.png";
import { useAuth } from "../context/useAuth";
import { ChangePasswordPanel } from "./ChangePassword";

export default function Settings() {
  const navigate = useNavigate();
  const { user, token } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100 px-4 py-10">
      <div className="mx-auto w-full max-w-5xl">
        <div className="flex justify-center mb-6">
          <img
            src={Logo}
            alt="Logo"
            className="w-12 h-12 object-contain cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="bg-white rounded-3xl shadow-sm px-6 py-7 h-fit">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-500 mb-3">
              Account
            </p>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Manage your profile and security preferences in one place.
            </p>

            <div className="mt-6 rounded-2xl bg-slate-50 px-4 py-4 border border-slate-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center text-violet-600">
                  <FiUser size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {user?.name || "Guest user"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {user?.email || "Sign in to manage your account"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="rounded-2xl border border-violet-100 bg-violet-50 px-4 py-3">
                <div className="flex items-center gap-3 text-violet-700">
                  <FiLock size={16} />
                  <span className="text-sm font-semibold">Security</span>
                </div>
                <p className="mt-2 text-xs text-violet-700/80">
                  Update your password and keep access to your account secure.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 px-4 py-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <FiShield size={16} />
                  <span className="text-sm font-semibold">Two-factor auth</span>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  This can live here next when you are ready to manage 2FA settings.
                </p>
              </div>
            </div>
          </aside>

          <section>
            {!token && (
              <div className="bg-amber-50 text-amber-700 text-sm font-medium px-4 py-3 rounded-2xl mb-5 border border-amber-100">
                Sign in to access your account settings.
              </div>
            )}

            <ChangePasswordPanel />
          </section>
        </div>
      </div>
    </div>
  );
}
