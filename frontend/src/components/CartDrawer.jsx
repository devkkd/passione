"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/Context/CartContext";

export default function CartDrawer() {
  const { items, drawerOpen, setDrawerOpen, increment, decrement, totalPrice } = useCart();

  if (!drawerOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 z-40"
        onClick={() => setDrawerOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-[480px] bg-white z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-8 pt-8 pb-5">
          <button
            onClick={() => setDrawerOpen(false)}
            className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors text-lg"
          >
            ✕
          </button>
          <h2 className="font-super text-xl font-normal text-gray-900">
            Shopping Cart ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          {/* spacer */}
          <div className="w-9" />
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-2 divide-y divide-gray-100">
          {items.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-16">
              Your cart is empty.
            </p>
          ) : (
            items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-5 py-6">
                {/* Image */}
                <div className="relative w-24 h-24 shrink-0 bg-[#e8edf2] rounded-sm overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover object-center"
                    sizes="96px"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[14px] font-semibold text-gray-900 leading-snug">
                      {product.title}
                    </h3>
                    <p className="text-[12px] text-gray-500 mt-0.5 leading-snug">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <p className="text-[14px] font-medium text-gray-900">
                      ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </p>

                    {/* Qty controls */}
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
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-8 py-6 border-t border-gray-100 flex flex-col gap-4">
            {/* Delivery note */}
            <p className="text-center text-[12px] text-gray-500">
              Complimentary Delivery with Effortless Returns
            </p>

            {/* Estimated total */}
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-semibold text-gray-900">Estimated Total</span>
              <span className="text-[14px] font-semibold text-gray-900">
                ${totalPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>

            {/* Buttons */}
            <Link
              href="/checkout"
              onClick={() => setDrawerOpen(false)}
              className="w-full py-3.5 text-sm font-semibold tracking-widest uppercase text-white transition-opacity hover:opacity-90 text-center block"
              style={{ background: "linear-gradient(180deg, #FAE395 0%, #785F1D 100%)" }}
            >
              Checkout
            </Link>

            <Link
              href="/Cart"
              onClick={() => setDrawerOpen(false)}
              className="w-full py-3.5 text-sm font-semibold tracking-widest uppercase text-gray-800 border border-gray-300 text-center hover:border-gray-500 transition-colors"
            >
              View Shopping Bag
            </Link>

            <button
              onClick={() => setDrawerOpen(false)}
              className="text-center text-[13px] text-gray-500 underline underline-offset-4 hover:text-gray-800 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
