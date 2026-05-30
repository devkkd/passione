import Image from "next/image";
import { newArrivalProducts } from "@/data/product";
import ProductListing from "@/components/ProductListing";
import Category from "@/components/Category";

export default function NewArrivalsPage() {
  return (
    <>
      {/* Hero — split layout */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[520px] md:min-h-[600px]">
        {/* Left — image */}
        <div className="relative w-full aspect-3/4 md:aspect-auto md:h-full min-h-[380px] bg-[#f0eeeb]">
          <Image
            src="/images/new-arrivals/new-arrivals.png"
            alt="New Arrivals"
            fill
            priority
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Right — text */}
        <div className="flex flex-col items-center justify-center text-center px-8 md:px-16 lg:px-24 py-14 md:py-0 bg-white">
          <h1 className="font-super text-3xl md:text-4xl lg:text-[2.6rem] font-normal text-gray-900 mb-6 leading-tight">
            Just In, New Arrivals
          </h1>
          <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed max-w-xs md:max-w-sm">
            Inspired by nature and shaped by design, our newest arrivals bring fresh
            perspective to everyday jewellery.
            <br />
            Discover pieces that reflect beauty in its most natural form.
            <br />
            New designs rooted in organic inspiration each piece captures a moment
            of nature, reimagined into something you can wear and cherish.
          </p>
        </div>
      </section>

      <Category />

      {/* Product listing with sort + filter */}
      <ProductListing
        initialProducts={newArrivalProducts}
        pageTitle="Just In, New Arrivals"
      />
    </>
  );
}
