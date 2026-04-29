import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiChevronDown, FiChevronUp, FiGrid, FiList } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products } from "../data/productsData";

const tabs = ["All Furniture", "Bedroom", "Living Room", "Home Office", "Dining Table", "More"];
const ITEMS_PER_PAGE = 6;
const maxPrice = Math.max(...products.map((product) => product.price));
const maxDiscount = Math.max(...products.map((product) => product.discount ?? 0));

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="mb-3 border-b border-slate-200 pb-3 last:mb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-left text-[13px] font-semibold text-slate-900"
      >
        {title}
        {open ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
      </button>
      {open && <div className="pt-3">{children}</div>}
    </div>
  );
}

export default function Shop() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialCategory = searchParams.get("category") || "All Furniture";
  const [activeTab, setActiveTab] = useState(initialCategory);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceLimit, setPriceLimit] = useState(maxPrice);
  const [discountLimit, setDiscountLimit] = useState(maxDiscount);

  const categories = useMemo(() => [...new Set(products.map((product) => product.category))], []);

  const filtered = useMemo(() => {
    let result = [...products];

    if (activeTab !== "All Furniture" && activeTab !== "More") {
      result = result.filter((product) => product.category === activeTab);
    }

    if (selectedCategories.length > 0) {
      result = result.filter((product) => selectedCategories.includes(product.category));
    }

    result = result.filter((product) => product.price <= priceLimit);
    result = result.filter((product) => (product.discount ?? 0) <= discountLimit);

    return result;
  }, [activeTab, discountLimit, priceLimit, selectedCategories]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const toggleCategory = (category) => {
    setActiveTab("All Furniture");
    setCurrentPage(1);
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category]
    );
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedCategories([]);
    setCurrentPage(1);
  };

  const pageTitle =
    selectedCategories.length > 0
      ? "Filtered Furniture"
      : activeTab === "All Furniture" || activeTab === "More"
        ? "All Furniture"
        : `${activeTab} Furniture`;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeTab]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategories, priceLimit, discountLimit]);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className="min-h-screen bg-[#eef3ff]">
      <Navbar />
      <div className="page-shell pb-8 pt-20">
        <p className="mb-3 text-[11px] text-slate-400">
          <button onClick={() => navigate("/")} className="transition-colors hover:text-slate-700">
            Home
          </button>
          {" / "}
          <span className="font-medium text-slate-700">List of Products</span>
        </p>

        <h1 className="mb-5 text-[28px] font-bold leading-tight text-slate-950 md:text-3xl">{pageTitle}</h1>

        <div className="mb-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  activeTab === tab ? "bg-black text-white shadow-sm" : "bg-[#d8dee8] text-slate-700 hover:bg-[#cfd6e1]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="text-xs text-slate-500">View</span>
            <button
              onClick={() => setViewMode("grid")}
              className={`rounded p-1.5 ${viewMode === "grid" ? "bg-slate-900 text-white" : "text-slate-400"}`}
            >
              <FiGrid size={14} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`rounded p-1.5 ${viewMode === "list" ? "bg-slate-900 text-white" : "text-slate-400"}`}
            >
              <FiList size={14} />
            </button>
          </div>
        </div>

        <div className="flex items-start gap-4 overflow-x-auto lg:overflow-visible">
          <aside className="w-[146px] shrink-0 px-1 lg:w-56">
            <h3 className="mb-5 text-[24px] font-bold leading-none text-slate-900">Short By</h3>

            <FilterSection title="Category">
              <ul className="flex flex-col gap-2">
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      type="button"
                      onClick={() => toggleCategory(category)}
                      className={`text-left text-[13px] leading-5 transition-colors ${
                        selectedCategories.includes(category) ? "font-medium text-slate-900" : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </FilterSection>

            <FilterSection title="Color Family" defaultOpen={false}>
              <div className="flex flex-wrap gap-2">
                {["#D97757", "#6366f1", "#f472b6", "#4ade80", "#facc15", "#1e293b", "#e2e8f0"].map((color) => (
                  <button
                    key={color}
                    className="h-6 w-6 rounded-full border-2 border-white shadow transition-transform hover:scale-110"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </FilterSection>

            <FilterSection title="Price" defaultOpen={false}>
              <input
                type="range"
                min={0}
                max={maxPrice}
                value={priceLimit}
                onChange={(event) => setPriceLimit(Number(event.target.value))}
                className="w-full accent-slate-900"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>$0</span>
                <span>${priceLimit.toFixed(0)}</span>
              </div>
            </FilterSection>

            <FilterSection title="Discount Range" defaultOpen={false}>
              <input
                type="range"
                min={0}
                max={maxDiscount}
                value={discountLimit}
                onChange={(event) => setDiscountLimit(Number(event.target.value))}
                className="w-full accent-slate-900"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>0%</span>
                <span>{discountLimit}%</span>
              </div>
            </FilterSection>
          </aside>

          <div className="min-w-[250px] flex-1 lg:min-w-0">
            <div className={`grid gap-4 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`}>
              {paginated.length > 0 ? (
                paginated.map((product) => <ProductCard key={product.id} product={product} viewMode={viewMode} />)
              ) : (
                <div className="col-span-full rounded-2xl bg-white/80 p-8 text-center text-sm text-slate-500 shadow-sm">
                  No furniture matches the selected category, price, and discount filters.
                </div>
              )}
            </div>

            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
                  disabled={currentPage === 1}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition-all hover:bg-slate-900 hover:text-white disabled:opacity-30"
                >
                  &#8249;
                </button>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`h-8 w-8 rounded-full border text-xs font-semibold transition-all ${
                      currentPage === page ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 text-slate-600 hover:border-slate-500"
                    }`}
                  >
                    {String(page).padStart(2, "0")}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition-all hover:bg-slate-900 hover:text-white disabled:opacity-30"
                >
                  &#8250;
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-14">
          <h2 className="mb-5 text-xl font-bold text-slate-900">Similar Items</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
