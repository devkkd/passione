"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { signatureProducts } from "@/data/product";

// How many cards visible per "page" at each breakpoint
// We handle this purely in JS so the progress bar is always accurate
const CARDS_PER_PAGE = 4; // desktop default (lg+)

// Split array into pages of n
function paginate(arr, size) {
  const pages = [];
  for (let i = 0; i < arr.length; i += size) {
    pages.push(arr.slice(i, i + size));
  }
  return pages;
}

export default function Signature() {
  const pages = paginate(signatureProducts, CARDS_PER_PAGE);
  const totalPages = pages.length;
  const [page, setPage] = useState(0);
  const [animDir, setAnimDir] = useState(null); // "left" | "right" | null

  const goTo = (next) => {
    if (next === page) return;
    setAnimDir(next > page ? "right" : "left");
    setPage(next);
  };

  const prev = () => page > 0 && goTo(page - 1);
  const next = () => page < totalPages - 1 && goTo(page + 1);

  // Progress bar: fill width proportional to current page
  const progressPercent = totalPages <= 1 ? 100 : (page / (totalPages - 1)) * 100;

  return (
    <section className="w-full py-14 md:py-20 bg-white overflow-hidden">
      {/* Section heading */}
      <h2 className="text-center text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-gray-900 mb-10 px-4">
        Signature Pieces or Timeless Favorites
      </h2>

      {/* Cards grid — always 4 columns on lg+, 2 on md, 1 on sm */}
      <div className="px-4 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {pages[page]?.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              description={product.description}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </div>

      {/* Navigation controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-6 mt-10 px-4">
          {/* Prev arrow */}
          <button
            onClick={prev}
            aria-label="Previous page"
            disabled={page === 0}
            className={`text-2xl leading-none transition-colors duration-200 select-none ${
              page === 0
                ? "text-gray-300 cursor-default"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            &#8249;
          </button>

          {/* Progress track */}
          <div className="relative w-40 md:w-56 h-[1.5px] bg-gray-200 rounded-full">
            <div
              className="absolute top-0 left-0 h-full bg-gray-800 rounded-full transition-all duration-500 ease-in-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Next arrow */}
          <button
            onClick={next}
            aria-label="Next page"
            disabled={page === totalPages - 1}
            className={`text-2xl leading-none transition-colors duration-200 select-none ${
              page === totalPages - 1
                ? "text-gray-300 cursor-default"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            &#8250;
          </button>
        </div>
      )}
    </section>
  );
}
