"use client";

import { useState, useMemo, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/category";
import { products } from "@/data/product";

// ─── Constants ────────────────────────────────────────────────────────────────
const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc",   label: "Price Ascending" },
  { value: "price-desc",  label: "Price Descending" },
  { value: "newest",      label: "Newest" },
];

const MIN_PRICE = Math.min(...products.map((p) => p.price));
const MAX_PRICE = Math.max(...products.map((p) => p.price));

// ─── Product card ─────────────────────────────────────────────────────────────
function ListingCard({ product }) {
  return (
    <Link href={`/products/${product.id}`} className="group flex flex-col cursor-pointer">
      <div className="relative w-full aspect-square bg-[#e8edf2] overflow-hidden rounded-sm">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="pt-4 text-center">
        <h3 className="text-[14px] font-semibold text-gray-900 leading-snug mb-1">
          {product.title}
        </h3>
        <p className="text-gray-500 text-[12px] leading-snug truncate px-2">
          {product.description}
        </p>
        <p className="mt-2 text-gray-800 text-[13px]">
          ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      </div>
    </Link>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="w-full min-h-screen bg-white" />}>
      <ProductsContent />
    </Suspense>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState(
    categories.find((c) => c.id === initialCat) ? initialCat : "all"
  );
  const activeCategoryData = categories.find((c) => c.id === activeCategory) || null;

  // Sort dropdown
  const [sortOpen, setSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");
  const sortRef = useRef(null);

  // Price filter dropdown (inline, no sidebar)
  const [filterOpen, setFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([MIN_PRICE, MAX_PRICE]);
  const [appliedPrice, setAppliedPrice] = useState([MIN_PRICE, MAX_PRICE]);
  const filterRef = useRef(null);

  // Sync applied category when tab changes (reset price filter)
  useEffect(() => {
    setAppliedPrice([MIN_PRICE, MAX_PRICE]);
    setPriceRange([MIN_PRICE, MAX_PRICE]);
  }, [activeCategory]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) setSortOpen(false);
      if (filterRef.current && !filterRef.current.contains(e.target)) setFilterOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Derived product list
  const displayProducts = useMemo(() => {
    let list = [...products];

    // Category filter from active tab
    if (activeCategory !== "all") {
      list = list.filter((p) => p.categoryId === activeCategory);
    }

    // Price filter
    list = list.filter((p) => p.price >= appliedPrice[0] && p.price <= appliedPrice[1]);

    // Sort
    if (sortBy === "price-asc")  list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "newest")     list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return list;
  }, [activeCategory, appliedPrice, sortBy]);

  const isPriceFiltered = appliedPrice[0] !== MIN_PRICE || appliedPrice[1] !== MAX_PRICE;

  return (
    <div className="w-full bg-white">

      {/* ── Category Hero Banner ── */}
      {activeCategoryData ? (
        <section className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[420px] md:min-h-[500px]">
          <div className="relative w-full aspect-3/4 md:aspect-auto md:h-full min-h-[300px] bg-[#f0eeeb]">
            <Image
              src={activeCategoryData.image}
              alt={activeCategoryData.label}
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col items-center justify-center text-center px-8 md:px-16 lg:px-24 py-14 md:py-0 bg-white">
            <h1 className="font-super text-3xl md:text-4xl lg:text-[2.8rem] font-normal text-gray-900 mb-6 leading-tight">
              {activeCategoryData.label}
            </h1>
            {activeCategoryData.description && (
              <div className="text-gray-500 text-sm md:text-[14px] leading-relaxed max-w-sm space-y-4">
                {activeCategoryData.description.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        <section className="w-full py-14 md:py-20 text-center bg-white border-b border-gray-100">
          <h1 className="font-super text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900">
            All Jewelry
          </h1>
          <p className="text-gray-500 text-sm mt-4 max-w-md mx-auto px-4">
            Explore our complete collection of handcrafted gemstone jewellery, each piece a story from nature.
          </p>
        </section>
      )}

      {/* ── Category tabs ── */}
      <div className="border-b border-gray-100 px-4 md:px-10 lg:px-16">
        <ul className="flex items-center overflow-x-auto scrollbar-hide">
          <li>
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-5 py-4 text-[12px] font-semibold tracking-widest uppercase transition-colors whitespace-nowrap border-b-2 ${
                activeCategory === "all"
                  ? "border-gray-900 text-gray-900"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              All Jewelry
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat.id}>
              <button
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-4 text-[12px] font-semibold tracking-widest uppercase transition-colors whitespace-nowrap border-b-2 ${
                  activeCategory === cat.id
                    ? "border-gray-900 text-gray-900"
                    : "border-transparent text-gray-400 hover:text-gray-700"
                }`}
              >
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Top bar: Sort / Count / Price Filter ── */}
      <div className="flex items-center justify-between px-4 md:px-10 lg:px-16 py-5 border-b border-gray-100">

        {/* Sort By dropdown */}
        <div className="relative" ref={sortRef}>
          <button
            onClick={() => setSortOpen((o) => !o)}
            className="flex items-center gap-2 border border-gray-300 px-4 py-2 text-[12px] font-semibold tracking-widest uppercase text-gray-700 hover:border-gray-500 transition-colors"
          >
            Sort By
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 10 6">
              <path d="M0 0l5 6 5-6z" />
            </svg>
          </button>
          {sortOpen && (
            <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-gray-200 shadow-lg z-30">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                  className={`w-full text-left px-5 py-4 text-[14px] transition-colors ${
                    sortBy === opt.value
                      ? "bg-gray-50 font-semibold text-gray-900"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Center: title + count */}
        <div className="text-center">
          <h2 className="font-super text-xl md:text-2xl font-normal text-gray-900">
            {activeCategoryData ? activeCategoryData.label : "All Jewelry"}
          </h2>
          <p className="text-[12px] text-gray-400 mt-0.5">
            {displayProducts.length} Product{displayProducts.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Price filter — inline dropdown */}
        <div className="relative" ref={filterRef}>
          <button
            onClick={() => {
              setPriceRange(appliedPrice);
              setFilterOpen((o) => !o);
            }}
            className={`flex items-center gap-2 border px-4 py-2 text-[12px] font-semibold tracking-widest uppercase transition-colors ${
              isPriceFiltered
                ? "border-gray-900 text-gray-900"
                : "border-gray-300 text-gray-700 hover:border-gray-500"
            }`}
          >
            {isPriceFiltered
              ? `$${appliedPrice[0].toLocaleString()} – $${appliedPrice[1].toLocaleString()}`
              : "Price Range"}
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 10 6">
              <path d="M0 0l5 6 5-6z" />
            </svg>
          </button>

          {filterOpen && (
            <div className="absolute top-full right-0 mt-1 w-72 bg-white border border-gray-200 shadow-lg z-30 p-5">
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-gray-500 mb-4">
                Price Range
              </p>

              {/* Min / Max display */}
              <div className="flex items-center justify-between mb-3">
                <span className="border border-gray-300 px-3 py-1.5 text-[12px] text-gray-700 w-24 text-center">
                  ${priceRange[0].toLocaleString()}
                </span>
                <span className="text-gray-300 text-sm">—</span>
                <span className="border border-gray-300 px-3 py-1.5 text-[12px] text-gray-700 w-24 text-center">
                  ${priceRange[1].toLocaleString()}
                </span>
              </div>

              {/* Sliders */}
              <input
                type="range"
                min={MIN_PRICE} max={MAX_PRICE} step={50}
                value={priceRange[0]}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  if (v < priceRange[1]) setPriceRange([v, priceRange[1]]);
                }}
                className="w-full accent-gray-800 mb-2"
              />
              <input
                type="range"
                min={MIN_PRICE} max={MAX_PRICE} step={50}
                value={priceRange[1]}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  if (v > priceRange[0]) setPriceRange([priceRange[0], v]);
                }}
                className="w-full accent-gray-800 mb-5"
              />

              {/* Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setPriceRange([MIN_PRICE, MAX_PRICE]);
                    setAppliedPrice([MIN_PRICE, MAX_PRICE]);
                    setFilterOpen(false);
                  }}
                  className="py-2 border border-gray-300 text-[12px] font-semibold tracking-widest uppercase text-gray-600 hover:border-gray-500 transition-colors"
                >
                  Clear
                </button>
                <button
                  onClick={() => {
                    setAppliedPrice(priceRange);
                    setFilterOpen(false);
                  }}
                  className="py-2 bg-gray-900 text-white text-[12px] font-semibold tracking-widest uppercase hover:bg-gray-700 transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Product grid ── */}
      <div className="px-4 md:px-10 lg:px-16 py-10">
        {displayProducts.length === 0 ? (
          <p className="text-center text-gray-400 py-20 text-sm">
            No products match your filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {displayProducts.map((product) => (
              <ListingCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
