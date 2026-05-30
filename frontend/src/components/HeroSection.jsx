"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    heading: "Jewels Born from\nNature's Own Hand",
    subheading: "Handcrafted in Thailand's\nAncient gem capital",
    description:
      "From The River-smoothed Sapphires Of Chanthaburi To The Amber-hued Topazes Of Mae Sai Each Gemstone Tells The Story Of A Land Alive With Colour. Wear It.",
    cta: "View Collections →",
    image: "/images/home/hero.png",
  },
  {
    id: 2,
    heading: "Crafted with\nTimeless Precision",
    subheading: "Where artistry meets\nnatural beauty",
    description:
      "Every piece is a testament to generations of craftsmanship, blending ancient techniques with contemporary elegance to create jewellery that endures.",
    cta: "Explore Now →",
    image: "/images/home/hero.png",
  },
  {
    id: 3,
    heading: "Stones That Carry\nThe Earth's Story",
    subheading: "Sourced from the\nworld's finest mines",
    description:
      "Each gemstone is hand-selected for its unique character, colour, and clarity — a rare fragment of the earth transformed into wearable art.",
    cta: "Discover More →",
    image: "/images/home/hero.png",
  },
  {
    id: 4,
    heading: "Wear the Rarest\nGifts of Nature",
    subheading: "Luxury redefined\nthrough gemstones",
    description:
      "From deep ocean blues to fiery sunset ambers, our collection captures the full spectrum of nature's most precious creations.",
    cta: "Shop Collection →",
    image: "/images/home/hero.png",
  },
  {
    id: 5,
    heading: "A Legacy of\nGem Excellence",
    subheading: "Rooted in tradition,\nbuilt for today",
    description:
      "Passione brings together the finest gemstones from Southeast Asia's most celebrated gem capitals, crafted into pieces that tell a story.",
    cta: "View All →",
    image: "/images/home/hero.png",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (index) => {
      if (animating || index === current) return;
      setAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 400);
    },
    [animating, current]
  );

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = () => goTo((current + 1) % slides.length);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  const slide = slides[current];

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden bg-black">
      {/* Background Image */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ opacity: animating ? 0 : 1 }}
      >
        <Image
          src={slide.image}
          alt="Hero background"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Content */}
      <div
        className="relative z-10 h-full flex flex-col justify-center px-12 md:px-20 max-w-xl transition-all duration-500"
        style={{ opacity: animating ? 0 : 1, transform: animating ? "translateY(12px)" : "translateY(0)" }}
      >
        {/* Main heading — GT Super font */}
        <h1 className="font-super text-white text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-tight mb-5 whitespace-pre-line">
          {slide.heading}
        </h1>

        {/* Subheading — GT Super italic feel, slightly smaller */}
        <h2 className="font-super text-white text-lg md:text-xl font-normal leading-snug mb-5 whitespace-pre-line border-b border-white/30 pb-5">
          {slide.subheading}
        </h2>

        {/* Description — Mona Sans (default font-sans) */}
        <p className="text-white/75 text-xs md:text-sm leading-relaxed mb-8 max-w-xs">
          {slide.description}
        </p>

        {/* CTA */}
        <a
          href="#"
          className="text-white text-sm tracking-wide hover:text-white/70 transition-colors duration-200 w-fit"
        >
          {slide.cta}
        </a>
      </div>

      {/* Prev Arrow */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white/70 hover:text-white transition-colors duration-200 text-2xl p-2"
      >
        &#8249;
      </button>

      {/* Next Arrow */}
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white/70 hover:text-white transition-colors duration-200 text-2xl p-2"
      >
        &#8250;
      </button>

      {/* Dot indicators — bottom left */}
      <div className="absolute bottom-8 left-12 md:left-20 z-20 flex gap-2 items-center">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-3 h-3 bg-white"
                : "w-2 h-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Scroll to Explore — bottom center */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <span className="text-white/50 text-xs tracking-widest uppercase">
          Scroll to Explore
        </span>
      </div>
    </section>
  );
}
