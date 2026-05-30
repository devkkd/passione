"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { products } from "@/data/product";

export default function SearchBar({ mobile = false, onSelect }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  // Filter products by title or description (case-insensitive)
  const results = query.trim().length >= 1
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleChange = (e) => {
    setQuery(e.target.value);
    setOpen(true);
  };

  const handleSelect = () => {
    setQuery("");
    setOpen(false);
    onSelect?.();
  };

  return (
    <div ref={wrapperRef} className={`relative ${mobile ? "w-full" : ""}`}>
      {/* Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => query.trim() && setOpen(true)}
          placeholder={mobile ? "Search..." : "Search rings, pendants, earrings..."}
          className={`pl-10 pr-4 py-2.5 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-gray-400 transition-all placeholder:text-gray-300 bg-white ${
            mobile ? "w-full" : "w-[260px] xl:w-[300px]"
          }`}
        />
      </div>

      {/* Dropdown results */}
      {open && query.trim().length >= 1 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 shadow-xl rounded-sm z-50 overflow-hidden">
          {results.length === 0 ? (
            <p className="px-4 py-4 text-[13px] text-gray-400">No products found.</p>
          ) : (
            <ul>
              {results.map((product) => (
                <li key={product.id} className="border-b border-gray-100 last:border-b-0">
                  <Link
                    href={`/products/${product.id}`}
                    onClick={handleSelect}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-10 h-10 shrink-0 bg-[#e8edf2] rounded-sm overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover object-center"
                        sizes="40px"
                      />
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-gray-900 truncate">
                        {product.title}
                      </p>
                      <p className="text-[11px] text-gray-400 truncate">
                        {product.description}
                      </p>
                    </div>

                    {/* Price */}
                    <p className="text-[12px] font-medium text-gray-700 shrink-0">
                      ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
