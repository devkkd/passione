import Image from "next/image";

export default function PetalAndStone() {
  return (
    <section className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[480px] md:min-h-[560px]">
      {/* Left — full-bleed image */}
      <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-full min-h-[320px]">
        <Image
          src="/images/home/hero.png"
          alt="Petal & Stone collection"
          fill
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Right — text content */}
      <div className="flex flex-col items-center justify-center text-center px-8 md:px-16 lg:px-24 py-14 md:py-0 bg-white">
        {/* Heading — GT Super */}
        <h2 className="font-super text-3xl md:text-4xl lg:text-[2.6rem] font-normal text-gray-900 mb-5 leading-tight">
          Petal &amp; Stone
        </h2>

        {/* Description — Mona Sans */}
        <p className="text-gray-500 text-sm md:text-[15px] leading-relaxed max-w-xs md:max-w-sm mb-8">
          A harmony of delicate petals and enduring stone crafted into timeless
          jewellery that blends softness with strength.
        </p>

        {/* CTA link with underline */}
        <a
          href="#"
          className="text-gray-800 text-sm tracking-wide border-b border-gray-400 pb-0.5 hover:text-gray-500 hover:border-gray-300 transition-colors duration-200"
        >
          Explore the Collection →
        </a>
      </div>
    </section>
  );
}
