"use client";

import { useState } from "react";

const testimonials = [
  {
    id: 1,
    stars: 5,
    review:
      '"I was nervous buying fine jewelry online but the GIA certification gave me complete confidence. The sapphire ring is beyond gorgeous the blue is so deep and alive. Worth every single baht."',
    name: "YUKI T.",
    location: "Tokyo, Japan",
    product: "River Stone Sapphire Bangle",
    verified: true,
  },
  {
    id: 2,
    stars: 5,
    review:
      '"I was nervous buying fine jewelry online but the GIA certification gave me complete confidence. The sapphire ring is beyond gorgeous the blue is so deep and alive. Worth every single baht."',
    name: "YUKI T.",
    location: "Tokyo, Japan",
    product: "River Stone Sapphire Bangle",
    verified: true,
  },
  {
    id: 3,
    stars: 5,
    review:
      '"I was nervous buying fine jewelry online but the GIA certification gave me complete confidence. The sapphire ring is beyond gorgeous the blue is so deep and alive. Worth every single baht."',
    name: "YUKI T.",
    location: "Tokyo, Japan",
    product: "River Stone Sapphire Bangle",
    verified: true,
  },
  {
    id: 4,
    stars: 5,
    review:
      '"I was nervous buying fine jewelry online but the GIA certification gave me complete confidence. The sapphire ring is beyond gorgeous the blue is so deep and alive. Worth every single baht."',
    name: "YUKI T.",
    location: "Tokyo, Japan",
    product: "River Stone Sapphire Bangle",
    verified: true,
  },
  {
    id: 5,
    stars: 5,
    review:
      '"I was nervous buying fine jewelry online but the GIA certification gave me complete confidence. The sapphire ring is beyond gorgeous the blue is so deep and alive. Worth every single baht."',
    name: "YUKI T.",
    location: "Tokyo, Japan",
    product: "River Stone Sapphire Bangle",
    verified: true,
  },
  {
    id: 6,
    stars: 5,
    review:
      '"Absolutely stunning craftsmanship. The opal earrings shimmer beautifully in every light. Packaging was exquisite and delivery was faster than expected."',
    name: "SARAH M.",
    location: "London, UK",
    product: "Opal & Iolite Blue Topaz Earrings",
    verified: true,
  },
  {
    id: 7,
    stars: 5,
    review:
      '"The pendant arrived in perfect condition. The gemstone quality is exceptional and the gold setting is flawless. I receive compliments every time I wear it."',
    name: "PRIYA K.",
    location: "Mumbai, India",
    product: "Emerald Drop Pendant",
    verified: true,
  },
  {
    id: 8,
    stars: 5,
    review:
      '"Bought this as an anniversary gift and my wife was speechless. The attention to detail is remarkable. Will definitely be ordering again."',
    name: "JAMES R.",
    location: "New York, USA",
    product: "Alexandrite Solitaire Ring",
    verified: true,
  },
  {
    id: 9,
    stars: 5,
    review:
      '"Passione truly lives up to its name. Every piece tells a story. The bangle I ordered is a work of art — I treasure it every single day."',
    name: "AMARA L.",
    location: "Paris, France",
    product: "Ruby Cluster Bangle",
    verified: true,
  },
  {
    id: 10,
    stars: 5,
    review:
      '"The quality exceeded my expectations. The stones are vibrant and the setting is incredibly secure. Customer service was also outstanding."',
    name: "CHEN W.",
    location: "Singapore",
    product: "Pink Tourmaline Rhodolite Opal",
    verified: true,
  },
];

const CARDS_PER_PAGE = 5;

function paginate(arr, size) {
  const pages = [];
  for (let i = 0; i < arr.length; i += size) {
    pages.push(arr.slice(i, i + size));
  }
  return pages;
}

function Stars({ count }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-black text-sm leading-none">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const pages = paginate(testimonials, CARDS_PER_PAGE);
  const totalPages = pages.length;
  const [page, setPage] = useState(0);

  const prev = () => page > 0 && setPage(page - 1);
  const next = () => page < totalPages - 1 && setPage(page + 1);

  const progressPercent =
    totalPages <= 1 ? 100 : (page / (totalPages - 1)) * 100;

  return (
    <section className="w-full py-16 md:py-24 bg-white overflow-hidden">
      {/* Top label */}
      <p className="text-center text-[11px] font-bold tracking-[0.22em] uppercase text-gray-500 mb-4">
        Customer Reviews
      </p>

      {/* Main heading — GT Super */}
      <h2 className="font-super text-center text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900 mb-6 px-4">
        What Our Customers Say
      </h2>

      {/* Rating summary */}
      <div className="flex items-center justify-center gap-2 mb-12">
        <span className="text-gray-800 text-sm font-semibold">4.9</span>
        <span className="text-black text-sm tracking-tight">★★★★★</span>
        <span className="text-gray-500 text-sm">2,847 verified reviews</span>
      </div>

      {/* Review cards */}
      <div className="px-4 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
          {pages[page]?.map((t) => (
            <div key={t.id} className="flex flex-col">
              <Stars count={t.stars} />

              {/* Review text */}
              <p className="text-gray-700 text-[13px] leading-relaxed mb-5 flex-1">
                {t.review}
              </p>

              {/* Reviewer info */}
              <div>
                <p className="text-[13px] font-bold text-gray-900">
                  {t.name}{" "}
                  <span className="font-normal text-gray-500">
                    — {t.location}
                  </span>
                </p>
                <p className="text-[12px] text-gray-500 mt-0.5">{t.product}</p>
                {t.verified && (
                  <p className="text-[12px] text-gray-400 mt-0.5">
                    ✓ Verified Purchase
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-6 mt-12 px-4">
          <button
            onClick={prev}
            aria-label="Previous"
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
          <div className="relative w-40 md:w-64 h-[1.5px] bg-gray-200 rounded-full">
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