import { useState } from "react";
import { FiArrowRight, FiArrowLeft } from "react-icons/fi";

const articles = [
  {
    id: 1,
    tag: "Furniture",
    title: "The Latest Furniture Trends for Spring",
    description:
      "Discover the modern trends for the upcoming spring season and refresh your living space.",
    author: "Andy Johnson",
    date: "12 Jan 225",
    readTime: "3 min read",
    avatar: "https://i.pravatar.cc/32?img=11",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  },
  {
    id: 2,
    tag: "Furniture",
    title: "Explore Stylish Furniture Trends for Spring",
    description:
      "Know the modern trends for the upcoming events and transform your home decor.",
    author: "Maria Rose",
    date: "15 Jan 225",
    readTime: "2 min read",
    avatar: "https://i.pravatar.cc/32?img=5",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
  },
  {
    id: 3,
    tag: "Furniture",
    title: "Modern Furniture Trends for Summer",
    description:
      "Explore the modern trends for the upcoming spring season and elevate your style.",
    author: "James Liu",
    date: "20 Jan 225",
    readTime: "3 min read",
    avatar: "https://i.pravatar.cc/32?img=8",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80",
  },
  {
    id: 4,
    tag: "Furniture",
    title: "Top Home Office Furniture for 2025",
    description:
      "Upgrade your workspace with the best ergonomic and stylish office furniture picks.",
    author: "Sara Kim",
    date: "25 Jan 225",
    readTime: "4 min read",
    avatar: "https://i.pravatar.cc/32?img=20",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80",
  },
  {
    id: 5,
    tag: "Furniture",
    title: "Minimalist Bedroom Design Ideas",
    description:
      "Explore clean, minimal bedroom furniture arrangements for a calming retreat.",
    author: "Luca Bruni",
    date: "30 Jan 225",
    readTime: "3 min read",
    avatar: "https://i.pravatar.cc/32?img=15",
    image:
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80",
  },
];

function ArticleCard({ article, isCenter }) {
  return (
    <div
      className={`bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-300 ${
        isCenter
          ? "shadow-2xl scale-100 md:scale-105 z-10"
          : "shadow-md scale-100"
      }`}
    >
      {/* Image */}
      <div className="w-full h-44 overflow-hidden sm:h-48">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <span className="text-xs text-violet-500 font-semibold uppercase tracking-wide">
          {article.tag}
        </span>
        <h3 className="text-sm font-bold text-gray-900 leading-snug md:text-base">
          {article.title}
        </h3>
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
          {article.description}
        </p>

        {/* Author */}
        <div className="flex items-center gap-2 mt-auto pt-3 border-t border-gray-100">
          <img
            src={article.avatar}
            alt={article.author}
            className="w-7 h-7 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-gray-800">
              {article.author}
            </span>
            <span className="text-xs text-gray-400">
              {article.date} · {article.readTime}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LatestTrends() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      Math.min(prev + 1, articles.length - visibleCount)
    );
  };

  const visibleArticles = articles.slice(startIndex, startIndex + visibleCount);

  return (
    <section className="bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="section-shell">
      {/* Top Row */}
      <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-md">
          <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest mb-1">
            Furniture
          </p>
          <h2 className="text-2xl font-bold text-gray-900 leading-tight md:text-3xl">
            Discover the Latest Trends
          </h2>
          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            Stay Updated With Our Information And Engaging Blog Posts About
            Modern Furniture And Fashion On The Industry
          </p>
        </div>

        <button className="flex items-center gap-2 bg-gray-900 text-white text-sm font-semibold px-5 py-2.5 w-fit hover:bg-violet-700 transition-all group self-start sm:self-center">
          Explore
          <FiArrowRight
            size={15}
            className="group-hover:translate-x-1 transition-transform"
          />
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
        {visibleArticles.map((article, index) => (
          <ArticleCard
            key={article.id}
            article={article}
            isCenter={index === 1}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="flex justify-end gap-2 mt-6">
        <button
          onClick={handlePrev}
          disabled={startIndex === 0}
          className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
            startIndex === 0
              ? "border-gray-200 text-gray-300 cursor-not-allowed"
              : "border-gray-400 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900"
          }`}
        >
          <FiArrowLeft size={15} />
        </button>
        <button
          onClick={handleNext}
          disabled={startIndex >= articles.length - visibleCount}
          className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
            startIndex >= articles.length - visibleCount
              ? "border-gray-200 text-gray-300 cursor-not-allowed"
              : "border-gray-400 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900"
          }`}
        >
          <FiArrowRight size={15} />
        </button>
      </div>
      </div>
    </section>
  );
}
