"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/Context/CartContext";

const promises = [
  {
    title: "The Golden Box",
    detail: "Thai temple-inspired gold foil box, FSC-certified, 75% recycled, organic Thai cotton ribbon",
  },
  {
    title: "Complimentary Shipping & Returns",
    detail: "120+ countries, DHL/FedEx tracked, free returns, 5-day refund",
  },
  {
    title: "Speak with a Personal Stylist",
    detail: "Thai gemology trained, via WhatsApp / video / Bangkok atelier on Sukhumvit Rd",
  },
  {
    title: "Responsibly Sourced",
    detail: "RJC member, 100% Fairtrade gold, chain-of-custody docs, annual Sustainability Report",
  },
  {
    title: "Size Guide",
    detail: "Free home ring-sizer kit, 60-day free resize, Thai/US/UK/EU/JP conversion tables",
  },
];

export default function CartPage() {
  const { items, increment, decrement, removeItem, totalPrice } = useCart();

  const totalCount = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="w-full bg-white min-h-screen">
      {/* Page heading */}
      <div className="border-b border-gray-100 px-4 md:px-10 lg:px-16 py-6">
        <h1 className="font-super text-2xl md:text-3xl font-normal text-gray-900 text-center">
          Shopping Cart ({totalCount})
        </h1>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-10 lg:px-16 py-10 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 items-start">

        {/* ── Left: Cart items ── */}
        <div>
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-6 py-24">
              <p className="text-gray-400 text-sm">Your cart is empty.</p>
              <Link
                href="/"
                className="text-sm font-semibold tracking-widest uppercase border border-gray-300 px-8 py-3 hover:border-gray-600 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-5 py-7">
                  {/* Image */}
                  <Link href={`/products/${product.id}`}>
                    <div className="relative w-24 h-24 shrink-0 bg-[#e8edf2] rounded-sm overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover object-center"
                        sizes="96px"
                      />
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-[15px] font-semibold text-gray-900 leading-snug">
                          {product.title}
                        </h3>
                        <p className="text-[12px] text-gray-500 mt-1 leading-snug max-w-xs">
                          {product.description}
                        </p>
                      </div>
                      <p className="text-[14px] font-semibold text-gray-900 shrink-0">
                        ${(product.price * quantity).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </p>
                    </div>

                    {/* Qty + Save for later */}
                    <div className="flex items-center gap-6 mt-4">
                      <div className="flex items-center border border-gray-300">
                        <button
                          onClick={() => decrement(product.id)}
                          className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors text-lg leading-none"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-[13px] font-medium text-gray-900">
                          {quantity}
                        </span>
                        <button
                          onClick={() => increment(product.id)}
                          className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors text-lg leading-none"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(product.id)}
                        className="text-[12px] text-gray-400 uppercase tracking-widest hover:text-gray-700 transition-colors"
                      >
                        Save for Later
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Right: Order summary ── */}
        <div className="flex flex-col gap-0">
          {/* Summary rows */}
          <div className="flex flex-col divide-y divide-gray-100 border-t border-gray-100">
            <div className="flex justify-between py-4 text-[13px] text-gray-700">
              <span>Estimated Total</span>
              <span className="font-semibold">
                ${totalPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between py-4 text-[13px] text-gray-700">
              <span>Complimentary Express Delivery</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between py-4 text-[13px] text-gray-700">
              <span>Estimated Tax</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between py-4">
              <span className="text-[14px] font-bold text-gray-900">Estimated Total</span>
              <span className="text-[14px] font-bold text-gray-900">
                ${totalPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-gray-400 mb-5">
            Complimentary Delivery with Effortless Returns
          </p>

          {/* Checkout button */}
          <Link
            href={items.length > 0 ? "/checkout" : "#"}
            className={`w-full py-4 text-sm font-semibold tracking-widest uppercase text-white text-center transition-opacity hover:opacity-90 ${items.length === 0 ? "pointer-events-none opacity-40" : ""}`}
            style={{ background: "linear-gradient(180deg, #FAE395 0%, #785F1D 100%)" }}
          >
            Checkout
          </Link>

          {/* Passione Promise */}
          <div className="mt-10 pt-8 border-t border-gray-100">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 mb-3">
              Our Commitment to You
            </p>
            <h2 className="font-super text-2xl font-normal text-gray-900 mb-4">
              The Passione Promise
            </h2>
            <p className="text-[13px] text-gray-500 leading-relaxed mb-6">
              Every detail of your experience — from the moment you discover a piece to the day it
              arrives at your door — is crafted with the same care we put into our jewellery.
            </p>

            <div className="flex flex-col divide-y divide-gray-100">
              {promises.map((p) => (
                <div key={p.title} className="grid grid-cols-2 gap-4 py-4">
                  <span className="text-[13px] font-semibold text-gray-800">{p.title}</span>
                  <span className="text-[12px] text-gray-500 leading-snug">{p.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
