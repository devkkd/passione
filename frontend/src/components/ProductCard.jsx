import Image from "next/image";

export default function ProductCard({ title, description, price, image }) {
  return (
    <div className="flex flex-col group cursor-pointer">
      {/* Image container */}
      <div className="relative w-full aspect-square bg-[#e8edf2] overflow-hidden rounded-sm">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>

      {/* Text content — centered */}
      <div className="pt-4 px-1 text-center">
        {/* Title — universal font (Mona Sans) */}
        <h3 className="text-[15px] font-semibold text-gray-900 leading-snug mb-1">
          {title}
        </h3>

        {/* Description — single line, ellipsis if overflow */}
        <p className="text-gray-500 text-[13px] leading-snug truncate">
          {description}
        </p>

        {/* Price */}
        <p className="mt-3 text-gray-800 text-[14px] tracking-wide">
          ${price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      </div>
    </div>
  );
}
