import Image from "next/image";
import { bestSellerProducts } from "@/data/product";
import ProductListing from "@/components/ProductListing";
import Category from "@/components/Category";

export default function BestSellersPage() {
  return (
    <>
      {/* Hero — split layout */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[520px] md:min-h-[600px]">
        {/* Left — image */}
        <div className="relative w-full aspect-3/4 md:aspect-auto md:h-full min-h-[380px] bg-[#f0eeeb]">
          <Image
            src="/images/best.png"
            alt="Best Sellers"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Right — text */}
        <div className="flex flex-col items-center justify-center text-center px-8 md:px-16 lg:px-24 py-14 md:py-0 bg-white">
          <h1 className="font-super text-3xl md:text-4xl lg:text-[2.6rem] font-normal text-gray-900 mb-6 leading-tight">
            Our Best Sellers
          </h1>
          <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed max-w-xs md:max-w-sm">
            Beloved by customers around the world, these are the pieces that
            speak for themselves.
            <br />
            Each one a testament to enduring craftsmanship and the timeless
            beauty of nature's finest gemstones.
            <br />
            Worn, gifted, and treasured — our most sought-after collection.
          </p>
        </div>
      </section>

      <Category/>

      {/* Product listing with sort + filter */}
      <ProductListing
        initialProducts={bestSellerProducts}
        pageTitle="Our Best Sellers"
      />
    </>
  );
}
