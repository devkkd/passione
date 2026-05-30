import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "@/data/product";
import RelatedProducts from "@/components/RelatedProducts";
import AddToCartButton from "@/components/AddToCartButton";

export async function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));
  if (!product) notFound();

  return (
    <>
      {/* ── Product Detail ── */}
      <section className="w-full bg-white py-10 md:py-16 px-4 md:px-10 lg:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">

          {/* Left — image */}
          <div className="relative w-full aspect-square bg-[#e8edf2] rounded-sm overflow-hidden">
            <Image
              src={product.image}
              alt={product.title}
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Right — info */}
          <div className="flex flex-col gap-5">
            {/* Title */}
            <h1 className="font-super text-2xl md:text-3xl lg:text-[2rem] font-normal text-gray-900 leading-snug">
              {product.title}
            </h1>

            {/* Price */}
            <p className="text-xl md:text-2xl text-gray-900 font-medium">
              ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>

            {/* Short description bold */}
            <p className="text-[14px] font-semibold text-gray-800">
              {product.description}
            </p>

            {/* Long description with inline HTML */}
            <p
              className="text-[13px] md:text-[14px] text-gray-600 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: product.longDescription }}
            />

            {/* Specs grid */}
            {product.specs?.length > 0 && (
              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-gray-100">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex flex-col gap-1">
                    <span className="text-[12px] font-semibold text-gray-800">
                      {spec.label}:
                    </span>
                    <span className="text-[12px] text-gray-500 leading-snug">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* CTA buttons */}
            <div className="flex flex-col gap-3 mt-4">
              {/* Add to Cart — gold gradient */}
              <AddToCartButton product={product} />

              {/* Buy Now — silver gradient */}
              <button
                className="w-full py-3.5 text-sm font-medium text-gray-700 tracking-wide transition-opacity duration-200 hover:opacity-90"
                style={{
                  background: "linear-gradient(180deg, #E9E9F3 0%, #767682 100%)",
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Products ── */}
      <RelatedProducts currentId={product.id} categoryId={product.categoryId} />
    </>
  );
}
