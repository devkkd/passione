"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/Context/CartContext";

const COUNTRIES = [
  "Thailand", "United States", "United Kingdom", "Japan", "Singapore",
  "Australia", "France", "Germany", "India", "UAE", "Canada", "Other",
];

export default function CheckoutPage() {
  const { items, totalPrice } = useCart();

  const [form, setForm] = useState({
    firstName: "", lastName: "",
    email: "", phone: "",
    country: "", address: "",
    city: "", region: "",
    zip: "",
  });

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire to payment / API
    alert("Order placed! (demo)");
  };

  return (
    <div className="w-full bg-white min-h-screen">

      {/* ── Top bar ── */}
      <div className="border-b border-gray-100 px-4 md:px-10 lg:px-16 py-4 flex items-center justify-between">
        {/* Back */}
        <Link
          href="/Cart"
          className="flex items-center gap-2 text-[13px] text-gray-500 hover:text-gray-900 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Shopping Bag
        </Link>

        {/* Title */}
        <h1 className="font-super text-xl md:text-2xl font-normal text-gray-900">
          Checkout
        </h1>

        {/* Login */}
        <div className="flex items-center gap-3">
          <span className="text-[13px] text-gray-400 hidden sm:block">Have an account?</span>
          <Link
            href="/user?redirect=/checkout"
            className="px-5 py-2 text-[12px] font-semibold tracking-widest uppercase text-white hover:opacity-90 transition-opacity"
            style={{ background: "linear-gradient(180deg, #FAE395 0%, #785F1D 100%)" }}
          >
            Login
          </Link>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-6xl mx-auto px-4 md:px-10 lg:px-16 py-10 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 items-start">

        {/* ── Left: Form ── */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-10">

          {/* 01. Customer Details */}
          <div>
            <h2 className="text-[13px] font-semibold text-gray-900 mb-6">
              01. Customer Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
              <Field label="First name*" placeholder="Enter your first name*" value={form.firstName} onChange={set("firstName")} required />
              <Field label="Last name*" placeholder="Enter your last name" value={form.lastName} onChange={set("lastName")} required />
              <Field label="Email address*" placeholder="Enter your email address" type="email" value={form.email} onChange={set("email")} required />
              <Field label="Mobile Phone Number*" placeholder="Enter your mobile phone number" type="tel" value={form.phone} onChange={set("phone")} required />
            </div>
          </div>

          {/* 02. Delivery Details */}
          <div>
            <h2 className="text-[13px] font-semibold text-gray-900 mb-6">
              02. Delivery Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
              {/* Country select */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-semibold tracking-wide uppercase text-gray-500">
                  Country*
                </label>
                <div className="relative">
                  <select
                    required
                    value={form.country}
                    onChange={set("country")}
                    className="w-full appearance-none border-b border-gray-300 bg-transparent py-2 pr-8 text-[13px] text-gray-700 focus:outline-none focus:border-gray-600 transition-colors"
                  >
                    <option value="" disabled>Select your country</option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <svg className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" fill="currentColor" viewBox="0 0 10 6">
                    <path d="M0 0l5 6 5-6z" />
                  </svg>
                </div>
              </div>

              <Field label="Address*" placeholder="Enter address*" value={form.address} onChange={set("address")} required />
              <Field label="City*" placeholder="Enter your city*" value={form.city} onChange={set("city")} required />
              <Field label="Region*" placeholder="Enter your region*" value={form.region} onChange={set("region")} required />
              <Field label="Zip / Postal code*" placeholder="Enter your zip / postal code*" value={form.zip} onChange={set("zip")} required />
            </div>
          </div>

          {/* Continue button */}
          <button
            type="submit"
            className="w-full py-4 text-sm font-semibold tracking-widest uppercase text-white transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(180deg, #FAE395 0%, #785F1D 100%)" }}
          >
            Continue with Checkout
          </button>

          {/* 03. Delivery Method — collapsed placeholder */}
          <SectionPlaceholder number="03" title="Delivery Method" />

          {/* 04. Payment — collapsed placeholder */}
          <SectionPlaceholder number="04" title="Payment" />
        </form>

        {/* ── Right: Order summary ── */}
        <div className="flex flex-col gap-0 lg:sticky lg:top-6">
          {/* Price breakdown */}
          <div className="flex flex-col divide-y divide-gray-100 border-t border-gray-100">
            <SummaryRow label="Estimated Total" value={`$${totalPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}`} />
            <SummaryRow label="Complimentary Express Delivery" value="$0.00" />
            <SummaryRow label="Estimated Tax" value="$0.00" />
            <SummaryRow
              label="Estimated Total"
              value={`$${totalPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
              bold
            />
          </div>
          <p className="text-[11px] text-gray-400 mt-1 mb-6">
            Complimentary Delivery with Effortless Returns
          </p>

          {/* Order of Summary */}
          <h3 className="font-super text-lg font-normal text-gray-900 mb-4">
            Order of Summary
          </h3>

          <div className="flex flex-col divide-y divide-gray-100">
            {items.length === 0 ? (
              <p className="text-[13px] text-gray-400 py-4">No items in cart.</p>
            ) : (
              items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-4 py-4">
                  <div className="relative w-20 h-20 shrink-0 bg-[#e8edf2] rounded-sm overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover object-center"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="text-[13px] font-semibold text-gray-900 leading-snug">
                        {product.title}
                      </p>
                      <p className="text-[13px] font-semibold text-gray-900 shrink-0">
                        ${(product.price * quantity).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-1 leading-snug">
                      {product.description}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-2">QTY : {quantity}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer links */}
          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 text-[11px] text-gray-400 flex-wrap">
              <Link href="#" className="hover:text-gray-700 transition-colors">Privacy Policy</Link>
              <span>|</span>
              <Link href="#" className="hover:text-gray-700 transition-colors">Return Policy</Link>
              <span>|</span>
              <Link href="#" className="hover:text-gray-700 transition-colors">Contact Us</Link>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
              </svg>
              Secure Checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function Field({ label, placeholder, type = "text", value, onChange, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-semibold tracking-wide uppercase text-gray-500">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="border-b border-gray-300 bg-transparent py-2 text-[13px] text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
      />
    </div>
  );
}

function SummaryRow({ label, value, bold }) {
  return (
    <div className={`flex justify-between py-3 ${bold ? "" : ""}`}>
      <span className={`text-[13px] ${bold ? "font-bold text-gray-900" : "text-gray-600"}`}>
        {label}
      </span>
      <span className={`text-[13px] ${bold ? "font-bold text-gray-900" : "text-gray-700"}`}>
        {value}
      </span>
    </div>
  );
}

function SectionPlaceholder({ number, title }) {
  return (
    <div className="border-t border-gray-100 pt-5">
      <h2 className="text-[13px] font-semibold text-gray-400">
        {number}. {title}
      </h2>
    </div>
  );
}
