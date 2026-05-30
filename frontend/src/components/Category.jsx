import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/category";

export default function Category() {
  return (
    <section className="w-full py-14 md:py-20 bg-white">
      {/* Section heading */}
      <h2 className="text-center text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-gray-900 mb-10 px-4">
        Shop by Category
      </h2>

      {/* 4-column grid */}
      <div className="px-4 md:px-10 lg:px-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/products?category=${cat.id}`}
            className="group flex flex-col items-center gap-3 cursor-pointer"
          >
            {/* Square image */}
            <div className="relative w-full aspect-square overflow-hidden rounded-sm bg-gray-100">
              <Image
                src={cat.image}
                alt={cat.label}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
              />
            </div>

            {/* Label */}
            <span className="text-sm text-gray-800 tracking-wide">
              {cat.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
