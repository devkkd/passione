"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/category";

// ─── Mini ProductCard (3-col layout variant) ────────────────────────────────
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

// ─── Sort options ────────────────────────────────────────────────────────────
const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc",   label: "Price Ascending" },
  { value: "price-desc",  label: "Price Descending" },
  { value: "newest",      label: "Newest" },
];

// ─── Main component ──────────────────────────────────────────────────────────
export default function ProductListing({ initialProducts, pageTitle }) {
  // Sort
  const [sortOpen, setSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");
  const sortRef = useRef(null);

  // Filter drawer
  const [filterOpen, setFilterOpen] = useState(false);

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState(() => {
    const prices = initialProducts.map((p) => p.price);
    return [Math.min(...prices), Math.max(...prices)];
  });
  const [appliedCategory, setAppliedCategory] = useState("all");
  const [appliedPrice, setAppliedPrice] = useState(() => {
    const prices = initialProducts.map((p) => p.price);
    return [Math.min(...prices), Math.max(...prices)];
  });

  const minPrice = useMemo(() => Math.min(...initialProducts.map((p) => p.price)), [initialProducts]);
  const maxPrice = useMemo(() => Math.max(...initialProducts.map((p) => p.price)), [initialProducts]);

  // Close sort dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) setSortOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Lock body scroll when filter drawer open
  useEffect(() => {
    document.body.style.overflow = filterOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [filterOpen]);

  // Derived filtered + sorted list
  const displayProducts = useMemo(() => {
    let list = [...initialProducts];

    // Category filter
    if (appliedCategory !== "all") {
      list = list.filter((p) => p.categoryId === appliedCategory);
    }

    // Price filter
    list = list.filter((p) => p.price >= appliedPrice[0] && p.price <= appliedPrice[1]);

    // Sort
    if (sortBy === "price-asc")  list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "newest")     list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return list;
  }, [initialProducts, appliedCategory, appliedPrice, sortBy]);

  const handleApplyFilter = () => {
    setAppliedCategory(selectedCategory);
    setAppliedPrice(priceRange);
    setFilterOpen(false);
  };

  const handleClearFilter = () => {
    setSelectedCategory("all");
    setPriceRange([minPrice, maxPrice]);
    setAppliedCategory("all");
    setAppliedPrice([minPrice, maxPrice]);
  };

  return (
    <div className="w-full bg-white">
      {/* ── Top bar ── */}
      <div className="flex items-center justify-between px-4 md:px-10 lg:px-16 py-5 border-b border-gray-100">
        {/* Sort By */}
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

        {/* Page title */}
        <h1 className="font-super text-xl md:text-2xl lg:text-3xl font-normal text-gray-900 text-center">
          {pageTitle}
        </h1>

        {/* Filters */}
        <button
          onClick={() => {
            setSelectedCategory(appliedCategory);
            setPriceRange(appliedPrice);
            setFilterOpen(true);
          }}
          className="flex items-center gap-2 border border-gray-300 px-4 py-2 text-[12px] font-semibold tracking-widest uppercase text-gray-700 hover:border-gray-500 transition-colors"
        >
          Filters
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 12h10M11 20h2" />
          </svg>
        </button>
      </div>

      {/* Product count */}
      <p className="px-4 md:px-10 lg:px-16 pt-4 text-[13px] text-gray-500">
        {displayProducts.length} Product{displayProducts.length !== 1 ? "s" : ""}
      </p>

      {/* ── Product grid — 3 columns ── */}
      <div className="px-4 md:px-10 lg:px-16 py-8">
        {displayProducts.length === 0 ? (
          <p className="text-center text-gray-400 py-20 text-sm">
            No products match your filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {displayProducts.map((product) => (
              <ListingCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* ── Filter Drawer (modal) ── */}
      {filterOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setFilterOpen(false)}
          />

          {/* Drawer panel */}
          <div className="fixed inset-y-0 right-0 w-full max-w-lg bg-white z-50 flex flex-col shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              <button
                onClick={() => setFilterOpen(false)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-8 py-6 flex flex-col gap-8">

              {/* Shop by Category */}
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-gray-500 mb-4">
                  Shop by Category
                </p>
                <div className="flex flex-wrap gap-2">
                  {/* All Jewelry pill */}
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`px-4 py-2 text-[13px] border transition-colors rounded-sm ${
                      selectedCategory === "all"
                        ? "bg-gray-900 text-white border-gray-900"
                        : "bg-white text-gray-700 border-gray-300 hover:border-gray-500"
                    }`}
                  >
                    All Jewelry
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 text-[13px] border transition-colors rounded-sm ${
                        selectedCategory === cat.id
                          ? "bg-gray-900 text-white border-gray-900"
                          : "bg-white text-gray-700 border-gray-300 hover:border-gray-500"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100" />

              {/* Price Range */}
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-gray-500 mb-4">
                  Price Range
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="border border-gray-300 px-3 py-2 text-[13px] text-gray-700 w-24 text-center">
                    ${priceRange[0].toLocaleString()}
                  </div>
                  <div className="flex-1 relative h-1 bg-gray-200 rounded-full">
                    <div
                      className="absolute h-full bg-gray-800 rounded-full"
                      style={{
                        left: `${((priceRange[0] - minPrice) / (maxPrice - minPrice)) * 100}%`,
                        right: `${100 - ((priceRange[1] - minPrice) / (maxPrice - minPrice)) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="border border-gray-300 px-3 py-2 text-[13px] text-gray-700 w-24 text-center">
                    ${priceRange[1].toLocaleString()}
                  </div>
                </div>
                {/* Min slider */}
                <div className="relative">
                  <input
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    step={50}
                    value={priceRange[0]}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val < priceRange[1]) setPriceRange([val, priceRange[1]]);
                    }}
                    className="w-full accent-gray-800 mb-2"
                  />
                  <input
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    step={50}
                    value={priceRange[1]}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val > priceRange[0]) setPriceRange([priceRange[0], val]);
                    }}
                    className="w-full accent-gray-800"
                  />
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="px-8 py-6 border-t border-gray-100 grid grid-cols-2 gap-4">
              <button
                onClick={handleClearFilter}
                className="py-3 border border-gray-300 text-[13px] font-semibold tracking-widest uppercase text-gray-700 hover:border-gray-500 transition-colors"
              >
                Clear All
              </button>
              <button
                onClick={handleApplyFilter}
                className="py-3 bg-gray-900 text-white text-[13px] font-semibold tracking-widest uppercase hover:bg-gray-700 transition-colors"
              >
                Apply Filter
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
