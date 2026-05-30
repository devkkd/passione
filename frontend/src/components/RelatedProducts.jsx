"use client";

import { useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/product";

const CARDS_PER_PAGE = 4;

function paginate(arr, size) {
  const pages = [];
  for (let i = 0; i < arr.length; i += size) pages.push(arr.slice(i, i + size));
  return pages;
}

export default function RelatedProducts({ currentId, categoryId }) {
  // Same category, exclude current product
  const related = products.filter(
    (p) => p.categoryId === categoryId && p.id !== currentId
  );

  const pages = paginate(related, CARDS_PER_PAGE);
  const totalPages = pages.length;
  const [page, setPage] = useState(0);

  if (related.length === 0) return null;

  const prev = () => page > 0 && setPage(page - 1);
  const next = () => page < totalPages - 1 && setPage(page + 1);
  const progressPercent = totalPages <= 1 ? 100 : (page / (totalPages - 1)) * 100;

  return (
    <section className="w-full py-14 md:py-20 bg-white overflow-hidden">
      {/* Heading */}
      <h2 className="font-super text-center text-2xl md:text-3xl font-normal text-gray-900 mb-10 px-4">
        You May Also Like
      </h2>

      {/* Cards */}
      <div className="px-4 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {pages[page]?.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <ProductCard
                title={product.title}
                description={product.description}
                price={product.price}
                image={product.image}
              />
            </Link>
          ))}
        </div>
      </div>

      {/* Navigation */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-6 mt-10 px-4">
          <button
            onClick={prev}
            aria-label="Previous"
            disabled={page === 0}
            className={`text-2xl leading-none transition-colors duration-200 select-none ${
              page === 0 ? "text-gray-300 cursor-default" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            &#8249;
          </button>

          <div className="relative w-40 md:w-56 h-[1.5px] bg-gray-200 rounded-full">
            <div
              className="absolute top-0 left-0 h-full bg-gray-800 rounded-full transition-all duration-500 ease-in-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <button
            onClick={next}
            aria-label="Next"
            disabled={page === totalPages - 1}
            className={`text-2xl leading-none transition-colors duration-200 select-none ${
              page === totalPages - 1 ? "text-gray-300 cursor-default" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            &#8250;
          </button>
        </div>
      )}
    </section>
  );
}
