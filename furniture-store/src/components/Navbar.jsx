
// import { useState, useRef, useEffect } from "react";
// import { FiChevronDown, FiMenu, FiX, FiShoppingCart } from "react-icons/fi";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../context/useCart";
// import Logo from "../assets/icons/Logo.png";

// const navLinks = [
//   {
//     label: "Shop Now",
//     path: "/shop",
//     dropdown: [
//       { label: "All Furniture", path: "/shop?category=All+Furniture" },
//       { label: "Bedroom", path: "/shop?category=Bedroom" },
//       { label: "Living Room", path: "/shop?category=Living+Room" },
//       { label: "Home Office", path: "/shop?category=Home+Office" },
//     ],
//   },
//   {
//     label: "Home Furniture",
//     path: "/shop?category=All+Furniture",
//     dropdown: [
//       { label: "All Furniture", path: "/shop?category=All+Furniture" },
//       { label: "Bedroom", path: "/shop?category=Bedroom" },
//       { label: "Home Office", path: "/shop?category=Home+Office" },
//       { label: "Dining Table", path: "/shop?category=Dining+Table" },
//     ],
//   },
//   {
//     label: "Living Room",
//     path: "/shop?category=Living+Room",
//     dropdown: [
//       { label: "All Living Room", path: "/shop?category=Living+Room" },
//       { label: "Sofas & Chairs", path: "/shop?category=Living+Room" },
//       { label: "Coffee Tables", path: "/shop?category=Dining+Table" },
//       { label: "Home Office", path: "/shop?category=Home+Office" },
//     ],
//   },
//   {
//     label: "About Us",
//     path: "/about/story",
//     dropdown: [
//       { label: "Our Story", path: "/about/story" },
//       { label: "Our Team", path: "/about/team" },
//       { label: "Careers", path: "/careers" },
//       { label: "Press", path: "/press" },
//     ],
//   },
//   {
//     label: "Contact Us",
//     path: "/contact",
//     dropdown: [
//       { label: "Get in Touch", path: "/contact" },
//       { label: "Support Center", path: "/support" },
//       { label: "Store Locator", path: "/stores" },
//       { label: "Returns", path: "/support" },
//     ],
//   },
// ];

// function DropdownMenu({ items, onSelect }) {
//   return (
//     <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-50">
//       {items.map((item) => (
//         <button
//           key={item.label}
//           onClick={() => onSelect(item.path)}
//           className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-violet-50 hover:text-violet-600 transition-colors"
//         >
//           {item.label}
//         </button>
//       ))}
//     </div>
//   );
// }

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [mobileExpanded, setMobileExpanded] = useState(null);
//   const navigate = useNavigate();
//   const { totalItems } = useCart();
//   const navRef = useRef(null);

//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (navRef.current && !navRef.current.contains(e.target)) {
//         setActiveDropdown(null);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSelect = (path) => {
//     navigate(path);
//     setActiveDropdown(null);
//     setMenuOpen(false);
//   };

//   return (
//     <nav ref={navRef} className="w-full bg-white px-6 py-3 flex items-center justify-between shadow-sm fixed top-0 right-0 left-0 z-50 md:px-12 lg:px-20">

//       {/* Logo */}
//       <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
//         <img src={Logo} alt="Logo" className="w-10 h-10 object-contain" />
//       </div>

//       {/* Desktop Nav */}
//       <ul className="hidden md:flex items-center gap-1">
//         {navLinks.map((link) => (
//           <li key={link.label} className="relative">
//             <button
//               onClick={() => setActiveDropdown(activeDropdown === link.label ? null : link.label)}
//               onMouseEnter={() => setActiveDropdown(link.label)}
//               className={`flex items-center gap-1 text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
//                 activeDropdown === link.label
//                   ? "text-violet-600 bg-violet-50"
//                   : "text-gray-700 hover:text-violet-700 hover:bg-violet-50"
//               }`}
//             >
//               {link.label}
//               <FiChevronDown
//                 size={14}
//                 className={`transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""}`}
//               />
//             </button>
//             {activeDropdown === link.label && (
//               <DropdownMenu items={link.dropdown} onSelect={handleSelect} />
//             )}
//           </li>
//         ))}
//       </ul>

//       {/* Desktop Right */}
//       <div className="hidden md:flex items-center gap-3">
//         <button onClick={() => navigate("/cart")} className="relative text-gray-700 hover:text-violet-600 transition-colors p-1">
//           <FiShoppingCart size={20} />
//           {totalItems > 0 && (
//             <span className="absolute -top-1 -right-1 w-4 h-4 bg-violet-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
//               {totalItems}
//             </span>
//           )}
//         </button>
//         <button onClick={() => navigate("/login")} className="text-sm font-medium text-white border border-purple-500 bg-[rgba(201,0,193,1)] rounded-full  hover:text-violet-600 transition-colors px-4 py-1.5">
//           Login
//         </button>
//         <button onClick={() => navigate("/register")} className="text-sm font-semibold text-[rgba(201,0,193,1)] border border-[rgba(201,0,193,1)] px-4 py-1.5 rounded-full hover:bg-[rgba(201,0,193,1)] hover:text-white transition-all">
//           Get started
//         </button>
//       </div>

//       {/* Mobile: Cart + Hamburger */}
//       <div className="flex items-center gap-3 md:hidden">
//         <button onClick={() => navigate("/cart")} className="relative text-gray-700 hover:text-violet-600 transition-colors">
//           <FiShoppingCart size={20} />
//           {totalItems > 0 && (
//             <span className="absolute -top-1 -right-1 w-4 h-4 bg-violet-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
//               {totalItems}
//             </span>
//           )}
//         </button>
//         <button className="text-gray-700" onClick={() => setMenuOpen(!menuOpen)}>
//           {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {menuOpen && (
//         <div className="absolute top-full left-0 w-full bg-white shadow-lg px-6 py-4 flex flex-col gap-1 md:hidden max-h-[80vh] overflow-y-auto">
//           {navLinks.map((link) => (
//             <div key={link.label}>
//               <button
//                 onClick={() => setMobileExpanded(mobileExpanded === link.label ? null : link.label)}
//                 className="flex items-center justify-between w-full text-sm text-gray-700 font-medium border-b border-gray-100 py-3 hover:text-violet-600 transition-colors"
//               >
//                 {link.label}
//                 <FiChevronDown
//                   size={14}
//                   className={`transition-transform duration-200 ${mobileExpanded === link.label ? "rotate-180 text-violet-600" : ""}`}
//                 />
//               </button>
//               {mobileExpanded === link.label && (
//                 <div className="flex flex-col bg-gray-50 rounded-lg my-1 overflow-hidden">
//                   {link.dropdown.map((item) => (
//                     <button
//                       key={item.label}
//                       onClick={() => handleSelect(item.path)}
//                       className="text-left px-5 py-2.5 text-sm text-gray-600 hover:bg-violet-50 hover:text-violet-600 transition-colors border-b border-gray-100 last:border-0"
//                     >
//                       {item.label}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//           <div className="flex gap-3 pt-2">
//             <button onClick={() => { navigate("/login"); setMenuOpen(false); }} className="flex-1 text-sm font-medium border border-gray-300 rounded-full py-2 hover:bg-gray-50">
//               Login
//             </button>
//             <button onClick={() => { navigate("/register"); setMenuOpen(false); }} className="flex-1 text-sm font-semibold bg-gray-900 text-white rounded-full py-2 hover:bg-gray-700">
//               Get started
//             </button>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }


import { useState, useRef, useEffect } from "react";
import { FiChevronDown, FiMenu, FiX, FiShoppingCart } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";
import { useAuth } from "../context/useAuth";
import Logo from "../assets/icons/Logo.png";

const navLinks = [
  {
    label: "Shop Now",
    path: "/shop",
    dropdown: [
      { label: "All Furniture", path: "/shop?category=All+Furniture" },
      { label: "Bedroom", path: "/shop?category=Bedroom" },
      { label: "Living Room", path: "/shop?category=Living+Room" },
      { label: "Home Office", path: "/shop?category=Home+Office" },
    ],
  },
  {
    label: "Home Furniture",
    path: "/shop?category=All+Furniture",
    dropdown: [
      { label: "All Furniture", path: "/shop?category=All+Furniture" },
      { label: "Bedroom", path: "/shop?category=Bedroom" },
      { label: "Home Office", path: "/shop?category=Home+Office" },
      { label: "Dining Table", path: "/shop?category=Dining+Table" },
    ],
  },
  {
    label: "Living Room",
    path: "/shop?category=Living+Room",
    dropdown: [
      { label: "All Living Room", path: "/shop?category=Living+Room" },
      { label: "Sofas & Chairs", path: "/shop?category=Living+Room" },
      { label: "Coffee Tables", path: "/shop?category=Dining+Table" },
      { label: "Home Office", path: "/shop?category=Home+Office" },
    ],
  },
  {
    label: "About Us",
    path: "/about/story",
    dropdown: [
      { label: "Our Story", path: "/about/story" },
      { label: "Our Team", path: "/about/team" },
      { label: "Careers", path: "/careers" },
      { label: "Press", path: "/press" },
    ],
  },
  {
    label: "Contact Us",
    path: "/contact",
    dropdown: [
      { label: "Get in Touch", path: "/contact" },
      { label: "Support Center", path: "/support" },
      { label: "Store Locator", path: "/stores" },
      { label: "Returns", path: "/support" },
    ],
  },
];

function DropdownMenu({ items, onSelect }) {
  return (
    <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-50">
      {items.map((item) => (
        <button
          key={item.label}
          onClick={() => onSelect(item.path)}
          className="w-full text-left px-4 py-2 text-sm text-gray-600 transition-colors hover:bg-[rgba(201,0,193,0.08)] hover:text-[rgba(201,0,193,1)]"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
        setAccountMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (path) => {
    navigate(path);
    setActiveDropdown(null);
    setAccountMenuOpen(false);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    setAccountMenuOpen(false);
    setMenuOpen(false);
    logout();
    navigate("/");
  };

  return (
    <nav ref={navRef} className="fixed z-50 w-full bg-white shadow-sm">
      <div className="page-shell flex items-center justify-between py-3">
        {/* Logo */}
        <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
          <img src={Logo} alt="Logo" className="w-10 h-10 object-contain" />
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label} className="relative">
              <button
              onClick={() => setActiveDropdown(activeDropdown === link.label ? null : link.label)}
              onMouseEnter={() => setActiveDropdown(link.label)}
              className={`flex items-center gap-1 text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
                activeDropdown === link.label
                  ? "text-[rgba(201,0,193,1)] bg-[rgba(201,0,193,0.08)]"
                  : "text-gray-700 hover:text-[rgba(201,0,193,1)] hover:bg-[rgba(201,0,193,0.08)]"
              }`}
            >
                {link.label}
                <FiChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""}`}
                />
              </button>
              {activeDropdown === link.label && (
                <DropdownMenu items={link.dropdown} onSelect={handleSelect} />
              )}
            </li>
          ))}
        </ul>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => navigate("/cart")} className="relative text-gray-700 transition-colors p-1 hover:text-[rgba(201,0,193,1)]">
            <FiShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-violet-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </button>
          {user ? (
            <div className="relative flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(201,0,193,1)] text-xs font-bold text-white">
                {user.name?.charAt(0)?.toUpperCase() || "U"}
              </div>
              <button
                onClick={() => setAccountMenuOpen((open) => !open)}
                className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-[rgba(201,0,193,0.35)] hover:text-[rgba(201,0,193,1)]"
              >
                Settings
              </button>

              {accountMenuOpen && (
                <div className="absolute right-0 top-full z-50 mt-3 w-72 rounded-2xl border border-gray-100 bg-white p-3 shadow-xl">
                  <div className="rounded-xl bg-gray-50 px-4 py-3">
                    <p className="text-sm font-semibold text-gray-900">
                      {user.name || "User"}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {user.email || "No email available"}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-col gap-1">
                    <button
                      onClick={() => handleSelect("/settings")}
                      className="w-full rounded-xl px-4 py-2 text-left text-sm font-medium text-gray-700 transition-colors hover:bg-[rgba(201,0,193,0.08)] hover:text-[rgba(201,0,193,1)]"
                    >
                      Change Password
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full rounded-xl px-4 py-2 text-left text-sm font-medium text-gray-700 transition-colors hover:bg-red-50 hover:text-red-500"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <button onClick={() => navigate("/login")} className="rounded-full bg-[rgba(201,0,193,1)] px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[rgba(176,0,169,1)]">
                Login
              </button>
              <button onClick={() => navigate("/register")} className="text-sm font-semibold text-[rgba(201,0,193,1)] border border-[rgba(201,0,193,1)] px-4 py-1.5 rounded-full hover:bg-[rgba(201,0,193,1)] hover:text-white transition-all">
                Get started
              </button>
            </>
          )}
        </div>

        {/* Mobile: Cart + Hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <button onClick={() => navigate("/cart")} className="relative text-gray-700 transition-colors hover:text-[rgba(201,0,193,1)]">
            <FiShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-violet-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </button>
          <button className="text-gray-700" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg px-6 py-4 flex flex-col gap-1 md:hidden max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <div key={link.label}>
              <button
                onClick={() => setMobileExpanded(mobileExpanded === link.label ? null : link.label)}
                className="flex items-center justify-between w-full text-sm text-gray-700 font-medium border-b border-gray-100 py-3 transition-colors hover:text-[rgba(201,0,193,1)]"
              >
                {link.label}
                <FiChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${mobileExpanded === link.label ? "rotate-180 text-[rgba(201,0,193,1)]" : ""}`}
                />
              </button>
              {mobileExpanded === link.label && (
                <div className="flex flex-col bg-gray-50 rounded-lg my-1 overflow-hidden">
                  {link.dropdown.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleSelect(item.path)}
                      className="border-b border-gray-100 px-5 py-2.5 text-left text-sm text-gray-600 transition-colors hover:bg-[rgba(201,0,193,0.08)] hover:text-[rgba(201,0,193,1)] last:border-0"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            {user ? (
              <div className="w-full rounded-2xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-900">
                  {user.name || "User"}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {user.email || "No email available"}
                </p>
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => handleSelect("/settings")}
                    className="flex-1 text-sm font-medium border border-gray-300 rounded-full py-2 hover:bg-white"
                  >
                    Change Password
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex-1 text-sm font-semibold bg-gray-900 text-white rounded-full py-2 hover:bg-gray-700"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <>
                <button onClick={() => { navigate("/login"); setMenuOpen(false); }} className="flex-1 text-sm font-medium border border-gray-300 rounded-full py-2 hover:bg-gray-50">
                  Login
                </button>
                <button onClick={() => { navigate("/register"); setMenuOpen(false); }} className="flex-1 text-sm font-semibold bg-gray-900 text-white rounded-full py-2 hover:bg-gray-700">
                  Get started
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
