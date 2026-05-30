const reviews = [
  {
    id: 1,
    stars: 5,
    review: '"I was nervous buying fine jewelry online but the GIA certification gave me complete confidence. The sapphire ring is beyond gorgeous the blue is so deep and alive. Worth every single baht."',
    name: "YUKI T.",
    location: "Tokyo, Japan",
    product: "River Stone Sapphire Bangle",
    verified: true,
  },
  {
    id: 2,
    stars: 5,
    review: '"I was nervous buying fine jewelry online but the GIA certification gave me complete confidence. The sapphire ring is beyond gorgeous the blue is so deep and alive. Worth every single baht."',
    name: "YUKI T.",
    location: "Tokyo, Japan",
    product: "River Stone Sapphire Bangle",
    verified: true,
  },
  {
    id: 3,
    stars: 5,
    review: '"I was nervous buying fine jewelry online but the GIA certification gave me complete confidence. The sapphire ring is beyond gorgeous the blue is so deep and alive. Worth every single baht."',
    name: "YUKI T.",
    location: "Tokyo, Japan",
    product: "River Stone Sapphire Bangle",
    verified: true,
  },
  {
    id: 4,
    stars: 5,
    review: '"Absolutely stunning craftsmanship. The opal earrings shimmer beautifully in every light. Packaging was exquisite and delivery was faster than expected."',
    name: "SARAH M.",
    location: "London, UK",
    product: "Opal & Iolite Blue Topaz Earrings",
    verified: true,
  },
  {
    id: 5,
    stars: 5,
    review: '"The pendant arrived in perfect condition. The gemstone quality is exceptional and the gold setting is flawless. I receive compliments every time I wear it."',
    name: "PRIYA K.",
    location: "Mumbai, India",
    product: "Emerald Drop Pendant",
    verified: true,
  },
  {
    id: 6,
    stars: 5,
    review: '"Bought this as an anniversary gift and my wife was speechless. The attention to detail is remarkable. Will definitely be ordering again."',
    name: "JAMES R.",
    location: "New York, USA",
    product: "Alexandrite Solitaire Ring",
    verified: true,
  },
  {
    id: 7,
    stars: 5,
    review: '"Passione truly lives up to its name. Every piece tells a story. The bangle I ordered is a work of art — I treasure it every single day."',
    name: "AMARA L.",
    location: "Paris, France",
    product: "Ruby Cluster Bangle",
    verified: true,
  },
  {
    id: 8,
    stars: 5,
    review: '"The quality exceeded my expectations. The stones are vibrant and the setting is incredibly secure. Customer service was also outstanding."',
    name: "CHEN W.",
    location: "Singapore",
    product: "Pink Tourmaline Rhodolite Opal",
    verified: true,
  },
  {
    id: 9,
    stars: 5,
    review: '"I have been collecting fine jewelry for over twenty years. This is the first time I have felt truly moved by a piece. The craftsmanship is museum-quality."',
    name: "ELENA V.",
    location: "Milan, Italy",
    product: "Botanica Collection Necklace",
    verified: true,
  },
  {
    id: 10,
    stars: 5,
    review: '"The gemstones are ethically sourced and the transparency around the supply chain gave me peace of mind. Beautiful jewellery with a conscience."',
    name: "MAYA S.",
    location: "Toronto, Canada",
    product: "Petal & Stone Earrings",
    verified: true,
  },
  {
    id: 11,
    stars: 5,
    review: '"Ordered a custom piece and the team was incredibly patient with my requests. The final result was beyond what I imagined. True artisans."',
    name: "DAVID K.",
    location: "Sydney, Australia",
    product: "Custom Sapphire Ring",
    verified: true,
  },
  {
    id: 12,
    stars: 5,
    review: '"This is not just jewelry. It is wearable art. The way the light catches the stones is mesmerizing. I will never buy from anyone else."',
    name: "LUCIA M.",
    location: "Barcelona, Spain",
    product: "Luminescence Collection Bracelet",
    verified: true,
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-black text-sm leading-none">★</span>
      ))}
    </div>
  );
}

export default function HappyCustomersPage() {
  return (
    <div className="w-full bg-white py-16 md:py-24 px-4 md:px-10 lg:px-16">
      {/* Heading */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="font-super text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900 mb-6 leading-tight">
          Happy Customers, Timeless Experiences
        </h1>
        <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed mb-4">
          Thousands of jewelry lovers trust Passione Jewelry for pieces that blend elegance with
          individuality. Each handcrafted design is created to inspire confidence, celebrate
          personal style, and deliver a lasting impression.
        </p>
        <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed mb-6">
          From first purchase to lifelong favorites, our customers keep coming back for quality
          they can feel and beauty that never fades.
        </p>

        {/* Rating summary */}
        <div className="flex items-center justify-center gap-2">
          <span className="text-gray-800 text-sm font-semibold">4.9</span>
          <span className="text-black text-sm tracking-tight">★★★★★</span>
          <span className="text-gray-500 text-sm">2,847 verified reviews</span>
        </div>
      </div>

      {/* Review cards — 3 columns */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {reviews.map((r) => (
          <div key={r.id} className="flex flex-col border border-gray-100 p-6">
            <Stars count={r.stars} />

            {/* Review text */}
            <p className="text-gray-700 text-[13px] leading-relaxed mb-5 flex-1">
              {r.review}
            </p>

            {/* Reviewer info */}
            <div>
              <p className="text-[13px] font-bold text-gray-900">
                {r.name}{" "}
                <span className="font-normal text-gray-500">— {r.location}</span>
              </p>
              <p className="text-[12px] text-gray-500 mt-0.5">{r.product}</p>
              {r.verified && (
                <p className="text-[12px] text-gray-400 mt-0.5">✓ Verified Purchase</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
