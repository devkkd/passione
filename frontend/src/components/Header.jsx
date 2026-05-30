"use client";

import { useState } from "react";
import Link from "next/link";
import { User, Heart, ShoppingCart, Sparkles, ChevronDown, X, Menu } from "lucide-react";
import { useCart } from "@/Context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import SearchBar from "@/components/SearchBar";

const NAV_LINKS = [
  { label: "New Arrival", href: "/new-arrival", icon: true },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "Our Story", href: "/our-story" },
  { label: "Collections", href: "/collections" },
];

const STORE_CATEGORIES = ["Rings", "Earrings", "Pendants", "Bangles"];

const EXTRA_LINKS = [
  { label: "Happy Customers", href: "/happy-customers" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  const { totalCount, setDrawerOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);

  return (
    <>
      <header className="w-full text-black bg-white relative z-30">

        {/* ── Top bar ── */}
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-4 flex items-center justify-between">

          {/* Left: hamburger (mobile) / spacer (desktop) */}
          <div className="flex-1 flex items-center">
            <button
              className="md:hidden p-1 -ml-1 text-gray-700 hover:text-gray-900 transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Center: Logo */}
          <div className="flex-1 flex justify-center">
            <Link
              href="/"
              className="font-super text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[0.85] text-center uppercase tracking-tighter whitespace-nowrap"
            >
              Passione Jewelry
            </Link>
          </div>

          {/* Right: icons */}
          <div className="flex-1 flex items-center justify-end gap-3 md:gap-4">
            {/* Search — desktop only */}
            <div className="hidden lg:block">
              <SearchBar />
            </div>

            <Link href="/user" aria-label="My account">
              <User strokeWidth={1.2} className="w-5 h-5 md:w-6 md:h-6 hover:opacity-60 transition-opacity" />
            </Link>

            <Heart strokeWidth={1.2} className="w-5 h-5 md:w-6 md:h-6 cursor-pointer hover:opacity-60 transition-opacity hidden sm:block" />

            {/* Cart */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="relative hover:opacity-60 transition-opacity"
              aria-label="Open cart"
            >
              <ShoppingCart strokeWidth={1.2} className="w-5 h-5 md:w-6 md:h-6" />
              {totalCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] rounded-full bg-gray-900 text-white text-[10px] font-bold flex items-center justify-center px-1 leading-none">
                  {totalCount > 99 ? "99+" : totalCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* ── Desktop nav ── */}
        <nav className="hidden md:block border-t border-gray-100">
          <ul className="flex justify-center items-center gap-6 lg:gap-10 py-2 text-[12px] lg:text-[13px] uppercase tracking-widest font-medium">
            <li>
              <Link href="/new-arrival" className="flex items-center gap-1.5 hover:text-gray-400 transition-colors">
                <Sparkles className="w-3.5 h-3.5 fill-black" />
                New Arrival
              </Link>
            </li>
            <li><Link href="/best-sellers" className="hover:text-gray-400 transition-colors">Best Sellers</Link></li>
            <li><Link href="/our-story" className="hover:text-gray-400 transition-colors">Our Story</Link></li>
            <li><Link href="/collections" className="hover:text-gray-400 transition-colors">Collections</Link></li>

            {/* Store dropdown */}
            <li className="relative group py-2">
              <button className="flex items-center gap-1 hover:text-gray-400 transition-colors cursor-pointer uppercase">
                Store <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute left-0 top-full pt-2 hidden group-hover:block z-50">
                <div className="bg-white border border-gray-100 shadow-xl min-w-[160px] py-2 rounded-sm">
                  {STORE_CATEGORIES.map((cat) => (
                    <Link
                      key={cat}
                      href={`/products?category=${cat.toLowerCase()}`}
                      className="block px-6 py-2.5 text-[12px] hover:bg-gray-50 transition-colors text-black"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
            </li>

            <li><Link href="/happy-customers" className="hover:text-gray-400 transition-colors">Happy Customers</Link></li>
            <li><Link href="/contact" className="hover:text-gray-400 transition-colors">Contact Us</Link></li>
          </ul>
        </nav>
      </header>

      {/* ── Mobile drawer ── */}
      {mobileOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            onClick={() => setMobileOpen(false)}
          />

          {/* Slide-in panel */}
          <div className="fixed top-0 left-0 h-full w-[280px] bg-white z-50 flex flex-col shadow-2xl md:hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
              <span className="font-super text-lg uppercase tracking-tighter">Menu</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Search */}
            <div className="px-5 py-4 border-b border-gray-100">
              <SearchBar mobile onSelect={() => setMobileOpen(false)} />
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto">
              <ul className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 px-5 py-4 text-[13px] font-semibold uppercase tracking-widest text-gray-800 border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      {link.icon && <Sparkles className="w-3.5 h-3.5 fill-black" />}
                      {link.label}
                    </Link>
                  </li>
                ))}

                {/* Store accordion */}
                <li>
                  <button
                    onClick={() => setStoreOpen((o) => !o)}
                    className="w-full flex items-center justify-between px-5 py-4 text-[13px] font-semibold uppercase tracking-widest text-gray-800 border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    Store
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${storeOpen ? "rotate-180" : ""}`} />
                  </button>
                  {storeOpen && (
                    <ul className="bg-gray-50">
                      {STORE_CATEGORIES.map((cat) => (
                        <li key={cat}>
                          <Link
                            href={`/products?category=${cat.toLowerCase()}`}
                            onClick={() => setMobileOpen(false)}
                            className="block px-8 py-3 text-[12px] uppercase tracking-widest text-gray-600 border-b border-gray-100 hover:text-gray-900 transition-colors"
                          >
                            {cat}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>

                {EXTRA_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-5 py-4 text-[13px] font-semibold uppercase tracking-widest text-gray-800 border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Bottom icons */}
            <div className="px-5 py-5 border-t border-gray-100 flex items-center gap-5">
              <Link href="/user" onClick={() => setMobileOpen(false)} aria-label="My account">
                <User strokeWidth={1.2} className="w-5 h-5 text-gray-700" />
              </Link>
              <Heart strokeWidth={1.2} className="w-5 h-5 text-gray-700 cursor-pointer" />
              <button
                onClick={() => { setMobileOpen(false); setDrawerOpen(true); }}
                className="relative"
                aria-label="Open cart"
              >
                <ShoppingCart strokeWidth={1.2} className="w-5 h-5 text-gray-700" />
                {totalCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] rounded-full bg-gray-900 text-white text-[10px] font-bold flex items-center justify-center px-1 leading-none">
                    {totalCount > 99 ? "99+" : totalCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </>
      )}

      <CartDrawer />
    </>
  );
}
