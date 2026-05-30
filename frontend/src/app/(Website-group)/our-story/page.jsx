import Image from "next/image";

export default function OurStoryPage() {
  return (
    <div className="w-full bg-white">

      {/* ── Hero: Heading + full-width image ── */}
      <section className="w-full pt-14 md:pt-20 pb-0 text-center px-4">
        <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-gray-400 mb-5">
          Our Story
        </p>
        <h1 className="font-super text-4xl md:text-5xl lg:text-6xl font-normal text-gray-900 mb-5 leading-tight">
          Drawn from, Earth's Heart
        </h1>
        <p className="text-[14px] font-semibold text-gray-800 mb-4">
          A love letter to Thailand, written in gold
        </p>
        <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed max-w-xl mx-auto mb-12">
          We did not set out to build a jewelry brand. We set out to find the most beautiful things
          in the world — and we found them in the rivers and earth of Thailand.
        </p>
      </section>

      {/* Full-width image */}
      <div className="relative w-full h-[420px] md:h-[560px] lg:h-[640px]">
        <Image
          src="/images/ourstory1.png"
          alt="Craftsman at work"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* ── Pull quote ── */}
      <section className="w-full py-20 md:py-28 px-6 text-center">
        <blockquote className="font-super text-2xl md:text-3xl lg:text-4xl font-normal text-gray-900 leading-snug max-w-3xl mx-auto mb-12">
          "We believe that every gemstone carries the memory of the place it was born the pressure,
          the heat, the slow passage of geological time. Our work is simply to honour that memory."
        </blockquote>

        <div className="w-full max-w-2xl mx-auto border-t border-gray-200 mb-12" />

        <p className="text-[13px] font-semibold text-gray-800 mb-3">
          Passione Jewelry was founded in Bangkok,
        </p>
        <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed max-w-2xl mx-auto">
          Thailand, in 2018 with a single, impassioned belief: that the most extraordinary jewels
          in the world are already here, waiting to be discovered, held, and worn. This is the story
          of how we found them and why we will never stop searching.
        </p>
      </section>

      {/* ── Chapter One ── */}
      <ChapterSection
        chapter="Chapter One"
        title="The Journey that Started It All"
        subtitle="A chance encounter in a gemstone market changed everything."
        body="It began not in a boardroom or a design studio, but in a crowded gemstone market in Chanthaburi — Thailand's ancient gem-trading capital, a river city where rubies and sapphires have changed hands for five hundred years. Our founder, Siriporn Wattanapruk, had come as a buyer for another house. She left as someone who knew she had found her life's work."
        quote='"An old miner placed a handful of blue sapphires in my palm. They were still rough, still raw from the earth. I felt the weight of the mountain in my hand. I thought: this cannot just become a commodity. This must become something worthy of what it is."'
        quoteAuthor="– John Deo, Founder"
        footer="She spent the next two years travelling through Thailand's gemstone regions — Chanthaburi, Kanchanaburi, Mae Sai, and Pai lin meeting miners, learning their trade, understanding the provenance and soul of each stone. She was not preparing for a business. She was falling in love."
        image="/images/ourstory2.png"
        imageAlt="Chapter One"
        imageLeft={true}
      />

      {/* ── Chapter Two ── */}
      <ChapterSection
        chapter="Chapter Two"
        title="Finding the Master Hands"
        subtitle="Some skills take thirty years to learn. We sought those people out."
        body="When Siriporn returned to Bangkok ready to begin, she faced a profound question: who could do justice to these stones? Fine Thai goldsmithing is a dying art taught master to apprentice over decades, its secrets passed in whispers across workbenches in the historic Bang Rak quarter of Bangkok."
        body2="She found Khun Somchai, a 67-year-old master goldsmith who had spent forty years perfecting the ancient Thai technique of thong phan: the layered gold texturing used in royal ceremonial jewellery. He had never worked with a designer before. He agreed, reluctantly at first, to meet."
        quote='"She showed me the sapphires. She did not tell me what to make. She asked what I saw in them. No one had ever asked me that before. I said: I see rivers. She said: then make rivers."'
        quoteAuthor="– Khun Somchai Rattanaphon, Head Goldsmith"
        footer="That conversation became the founding philosophy of Passione: the gemstone leads. The artisan listens. The jewel follows. Every collection since has begun not with a sketch, but with a stone."
        image="/images/ourstory3.png"
        imageAlt="Chapter Two"
        imageLeft={false}
      />

      {/* ── Chapter Three ── */}
      <ChapterSection
        chapter="Chapter Three"
        title="Nature as First Designer"
        subtitle="We looked at the world around us and understood: it had already done the work."
        body="The Botanica collection — our first — was conceived during a single afternoon at Erawan Waterfall in Kanchanaburi. Siriporn sat by the water watching the way the light moved through the emerald pool, refracting into shards of blue and gold across the moss-covered rocks below."
        body2="She sketched nothing. She simply watched. When she returned to the atelier, she told Khun Somchai: 'I want to wear that afternoon.' The result was a pendant in which a single green tourmaline — the exact shade of Erawan's deepest pool — was set in organic gold prongs shaped like the tendrils of a climbing plant."
        footer="It sold out in four days. Since then, every Passione collection draws its vocabulary from a specific place in Thailand's landscape — a forest floor after rain, a drift of lotus petals on the Chao Phraya, the deep crimson of a ruby mine at sunset. Nature is not our inspiration. Nature is our designer. We are simply the translators."
        image="/images/ourstory4.png"
        imageAlt="Chapter Three"
        imageLeft={true}
      />

      {/* ── Closing quote ── */}
      <section className="w-full py-20 md:py-28 px-6 text-center">
        <blockquote className="font-super text-2xl md:text-3xl lg:text-[2.2rem] font-normal text-gray-900 leading-snug max-w-3xl mx-auto mb-10">
          " Luxury is not about the price of a thing. It is about the depth of thought behind it —
          the knowledge that someone cared enough to make every detail worthy of the person who will wear it.
        </blockquote>
        <p className="text-[12px] font-bold tracking-[0.18em] uppercase text-gray-700">
          Siriporn Wattanapruk ·
        </p>
        <p className="text-[12px] font-bold tracking-[0.18em] uppercase text-gray-700 mt-1">
          Founder &amp; Creative Director
        </p>
      </section>

    </div>
  );
}

// ─── Reusable chapter section ─────────────────────────────────────────────────
function ChapterSection({
  chapter, title, subtitle, body, body2, quote, quoteAuthor, footer,
  image, imageAlt, imageLeft,
}) {
  return (
    <section className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[600px] md:min-h-[680px]">
      {/* Image */}
      <div
        className={`relative w-full aspect-3/4 md:aspect-auto md:h-full min-h-[360px] bg-[#f0eeeb] ${
          imageLeft ? "md:order-1" : "md:order-2"
        }`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Text */}
      <div
        className={`flex flex-col justify-center px-8 md:px-12 lg:px-16 py-14 md:py-16 bg-white ${
          imageLeft ? "md:order-2" : "md:order-1"
        }`}
      >
        {/* Chapter label */}
        <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-gray-400 mb-4">
          {chapter}
        </p>

        {/* Title */}
        <h2 className="font-super text-3xl md:text-4xl font-normal text-gray-900 mb-4 leading-tight">
          {title}
        </h2>

        {/* Subtitle */}
        <p className="text-[14px] font-semibold text-gray-800 mb-5">
          {subtitle}
        </p>

        {/* Body */}
        <p className="text-gray-500 text-[13px] md:text-[14px] leading-relaxed mb-4 text-center">
          {body}
        </p>

        {body2 && (
          <p className="text-gray-500 text-[13px] md:text-[14px] leading-relaxed mb-6 text-center">
            {body2}
          </p>
        )}

        {/* Pull quote */}
        {quote && (
          <div className="bg-gray-50 border-l-0 px-5 py-5 mb-6">
            <p className="text-[13px] md:text-[14px] text-gray-700 leading-relaxed italic mb-3">
              {quote}
            </p>
            {quoteAuthor && (
              <p className="text-[12px] font-semibold text-gray-800">{quoteAuthor}</p>
            )}
          </div>
        )}

        {/* Footer paragraph */}
        {footer && (
          <p className="text-gray-500 text-[13px] md:text-[14px] leading-relaxed text-center">
            {footer}
          </p>
        )}
      </div>
    </section>
  );
}
