import Image from "next/image";
import Link from "next/link";

const sections = [
  {
    title: "Botanica",
    subtitle: "Nature, reimagined in its most refined form.",
    body: "Inspired by the quiet poetry of the natural world, Botanica captures the fluidity of leaves, vines, and organic textures through sculptural design. Each piece reflects a harmony between raw inspiration and refined craftsmanship — transforming nature's beauty into timeless, wearable art.",
    image: "/images/collection1.png",
    imageAlt: "Botanica collection",
    imageLeft: true,
  },
  {
    title: "Petal & Stone",
    subtitle: "Where softness meets strength.",
    body: "Delicate yet enduring, Petal & Stone brings together the gentle elegance of floral forms with the grounding presence of stone. The collection balances lightness and structure, creating pieces that feel both romantic and modern — designed to be worn with effortless grace.",
    image: "/images/collection2.png",
    imageAlt: "Petal & Stone collection",
    imageLeft: false,
  },
  {
    title: "Luminescence",
    subtitle: "Light captured in every facet.",
    body: "Luminescence is a celebration of radiance — gemstones chosen for their exceptional clarity and the way they hold light. Each piece is crafted to shimmer with quiet intensity, moving between the understated and the extraordinary with every shift of the light.",
    image: "/images/collection3.png",
    imageAlt: "Luminescence collection",
    imageLeft: true,
  },
  {
    title: "Infinity",
    subtitle: "Crafted to endure, designed to evolve.",
    body: "Infinity draws from the idea that true beauty is without end. Clean lines, considered proportions, and enduring materials come together in pieces that transcend trend — jewellery that grows more meaningful with every year it is worn.",
    image: "/images/collection4.png",
    imageAlt: "Infinity collection",
    imageLeft: false,
  },
  {
    title: "Prestige",
    subtitle: "Reserved for those who seek the exceptional.",
    body: "Prestige is our most elevated offering — rare gemstones, intricate settings, and uncompromising craftsmanship. Each piece in this collection is a singular creation, made for those who understand that true luxury lies in the details that most will never notice.",
    image: "/images/collection5.png",
    imageAlt: "Prestige collection",
    imageLeft: true,
  },
  {
    title: "River Stone",
    subtitle: "Shaped by time, worn with intention.",
    body: "River Stone honours the beauty of the earth in its most elemental form. Smooth, organic shapes and earth-toned gemstones evoke the quiet power of nature's own hand — pieces that feel ancient and immediate at once, grounding the wearer in something real.",
    image: "/images/collection6.png",
    imageAlt: "River Stone collection",
    imageLeft: false,
  },
];

export default function Collections() {
  return (
    <div className="w-full bg-white">
      {sections.map((section, i) => (
        <section
          key={i}
          className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[480px] md:min-h-[520px]"
        >
          {/* Image — conditionally left or right */}
          <div
            className={`relative w-full aspect-3/4 md:aspect-auto md:h-full min-h-[320px] bg-[#f0eeeb] ${
              section.imageLeft ? "md:order-1" : "md:order-2"
            }`}
          >
            <Image
              src={section.image}
              alt={section.imageAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Text — opposite side */}
          <div
            className={`flex flex-col items-center justify-center text-center px-8 md:px-16 lg:px-24 py-14 md:py-0 bg-white ${
              section.imageLeft ? "md:order-2" : "md:order-1"
            }`}
          >
            {/* Title */}
            <h2 className="font-super text-3xl md:text-4xl font-normal text-gray-900 mb-4 leading-tight">
              {section.title}
            </h2>

            {/* Subtitle */}
            <p className="text-[14px] font-semibold text-gray-800 mb-4">
              {section.subtitle}
            </p>

            {/* Body */}
            <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed max-w-sm mb-8">
              {section.body}
            </p>

            {/* CTA */}
            <Link
              href="/new-arrival"
              className="text-gray-800 text-sm tracking-wide border-b border-gray-400 pb-0.5 hover:text-gray-500 hover:border-gray-300 transition-colors duration-200"
            >
              Explore the Collection →
            </Link>
          </div>
        </section>
      ))}
    </div>
  );
}
