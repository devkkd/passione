"use client";

import { useCart } from "@/Context/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="w-full py-3.5 text-sm font-medium text-white tracking-wide transition-opacity duration-200 hover:opacity-90"
      style={{
        background: "linear-gradient(180deg, #FAE395 0%, #785F1D 100%)",
      }}
    >
      + Add to Cart
    </button>
  );
}
