import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import Logo from "../assets/icons/Logo.png";

const aboutLinks = ["FAQ", "Contact", "Returns", "Blog", "Shipping"];
const supportLinks = ["Affiliates", "Apple Pay Payments", "Returns", "Returns Policy", "Returns"];
const socialLinks = [
  { icon: <FaFacebookF size={13} />, label: "Facebook" },
  { icon: <FaInstagram size={13} />, label: "Instagram" },
  { icon: <FaTwitter size={13} />, label: "Twitter" },
  { icon: <FaLinkedinIn size={13} />, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="section-shell pt-12 pb-6">
        <div className="mb-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            <img src={Logo} alt="Logo" className="h-10 w-10 object-contain" />
            <p className="max-w-xs text-xs leading-relaxed text-gray-500">
              Join our newsletter to stay up to date on features and releases.
            </p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-xs outline-none transition-colors focus:border-violet-400"
              />
              <button className="whitespace-nowrap rounded-lg bg-gray-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-violet-700">
                Subscribe
              </button>
            </div>
            <p className="text-xs leading-relaxed text-gray-400">
              By subscribing you agree to our Privacy Policy and provide consent to receive
              updates from our company.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-gray-900">About Us</h4>
            <ul className="flex flex-col gap-2">
              {aboutLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-xs text-gray-500 transition-colors hover:text-violet-600">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-gray-900">Customer Support</h4>
            <ul className="flex flex-col gap-2">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-xs text-gray-500 transition-colors hover:text-violet-600">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-gray-900">Follow Us</h4>
            <ul className="flex flex-col gap-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href="#"
                    className="group flex items-center gap-2 text-xs text-gray-500 transition-colors hover:text-violet-600"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 transition-colors group-hover:bg-violet-100">
                      {social.icon}
                    </span>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-400">© 2022 GFX Future. All rights reserved.</p>
          <div className="flex items-center gap-4 sm:ml-auto">
            {["Privacy Policy", "Terms of Service", "Cookies Settings"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-gray-400 transition-colors hover:text-violet-600"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
