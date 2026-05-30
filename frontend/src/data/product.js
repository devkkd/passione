// All products — max 12, sorted latest first by createdAt
// isSignature:   shown in Signature section
// isNewArrival:  shown in New Arrivals page
// isBestSeller:  shown in Best Sellers page
// categoryId: "rings" | "pendants" | "bangles" | "earrings"
export const products = [
  {
    id: 1,
    title: "Opal & Iolite Blue Topaz Earrings",
    description: "Opal & Iolite Drop Earrings – Blue Topaz & Silver Statement Earrings",
    longDescription:
      "Add a touch of <strong>celestial elegance</strong> to your jewelry collection with these breathtaking handcrafted earrings. Featuring a mesmerizing Ethiopian Opal at the center, encircled by deep blue Iolite gemstones and shimmering Blue Topaz accents, these earrings exude sophisticated charm and luxury. Set in silver, the cool-toned hues create an ethereal glow, perfect for both special occasions and everyday elegance.",
    price: 1200.00,
    image: "/images/home/hero.png",
    images: ["/images/home/hero.png", "/images/home/hero.png", "/images/home/hero.png"],
    isSignature: true,
    isNewArrival: true,
    isBestSeller: false,
    categoryId: "earrings",
    createdAt: "2025-05-20",
    specs: [
      { label: "Gemstones", value: "Ethiopian Opal, Iolite, Blue Topaz" },
      { label: "Closure", value: "Secure Lever-back Hooks" },
      { label: "Style", value: "Vintage-Inspired, Statement, Timeless" },
    ],
  },
  {
    id: 2,
    title: "Rustile Malachite Earrings",
    description: "Rutilated Quartz – Strength Meets Transformation",
    longDescription:
      "These striking earrings feature <strong>Rutilated Quartz</strong> paired with vivid Malachite, creating a bold contrast of golden needles against deep green. Each stone is hand-set in oxidised silver, celebrating the raw beauty of nature's most powerful minerals.",
    price: 1500.00,
    image: "/images/home/hero.png",
    images: ["/images/home/hero.png", "/images/home/hero.png", "/images/home/hero.png"],
    isSignature: true,
    isNewArrival: true,
    isBestSeller: true,
    categoryId: "earrings",
    createdAt: "2025-05-18",
    specs: [
      { label: "Gemstones", value: "Rutilated Quartz, Malachite" },
      { label: "Closure", value: "Push-back Studs" },
      { label: "Style", value: "Bold, Artisan, Contemporary" },
    ],
  },
  {
    id: 3,
    title: "Pink Tourmaline Rhodolite Opal",
    description: "Pink Tourmaline & Opal Statement Earrings – Rhodolite Garnet & Rose Gold Floral Dangle Earrings",
    longDescription:
      "A celebration of femininity and colour, these <strong>floral dangle earrings</strong> combine Pink Tourmaline, Rhodolite Garnet, and Ethiopian Opal in a rose gold setting. Each petal is individually set to catch the light from every angle.",
    price: 1800.00,
    image: "/images/home/hero.png",
    images: ["/images/home/hero.png", "/images/home/hero.png", "/images/home/hero.png"],
    isSignature: true,
    isNewArrival: true,
    isBestSeller: true,
    categoryId: "earrings",
    createdAt: "2025-05-15",
    specs: [
      { label: "Gemstones", value: "Pink Tourmaline, Rhodolite Garnet, Opal" },
      { label: "Closure", value: "French Wire" },
      { label: "Style", value: "Floral, Romantic, Statement" },
    ],
  },
  {
    id: 4,
    title: "Rusite & Garnet Earrings",
    description: "Golden Rutilated Quartz Earrings – A Touch of Nature's Magic",
    longDescription:
      "Golden rutile threads run through clear quartz like captured sunlight, paired with deep red Garnet drops. These <strong>nature-inspired earrings</strong> are set in 18k yellow gold vermeil, making them a timeless addition to any collection.",
    price: 2100.00,
    image: "/images/home/hero.png",
    images: ["/images/home/hero.png", "/images/home/hero.png", "/images/home/hero.png"],
    isSignature: true,
    isNewArrival: false,
    isBestSeller: true,
    categoryId: "earrings",
    createdAt: "2025-05-12",
    specs: [
      { label: "Gemstones", value: "Golden Rutilated Quartz, Garnet" },
      { label: "Closure", value: "Lever-back" },
      { label: "Style", value: "Nature-Inspired, Elegant, Timeless" },
    ],
  },
  {
    id: 5,
    title: "Sapphire & Diamond Ring",
    description: "Deep Blue Ceylon Sapphire set in 18k White Gold with Diamond Halo",
    longDescription:
      "A <strong>royal blue Ceylon Sapphire</strong> takes centre stage, surrounded by a halo of brilliant-cut diamonds set in 18k white gold. This ring is a symbol of enduring love and refined taste, crafted to be worn for generations.",
    price: 3200.00,
    image: "/images/home/hero.png",
    images: ["/images/home/hero.png", "/images/home/hero.png", "/images/home/hero.png"],
    isSignature: true,
    isNewArrival: true,
    isBestSeller: true,
    categoryId: "rings",
    createdAt: "2025-05-10",
    specs: [
      { label: "Gemstones", value: "Ceylon Sapphire, Diamonds" },
      { label: "Metal", value: "18k White Gold" },
      { label: "Style", value: "Halo, Classic, Bridal" },
    ],
  },
  {
    id: 6,
    title: "Emerald Drop Pendant",
    description: "Colombian Emerald Pendant – Vivid Green Gemstone in Yellow Gold Setting",
    longDescription:
      "A <strong>vivid Colombian Emerald</strong> is suspended in a hand-crafted 18k yellow gold bezel, allowing the stone's natural inclusions — its jardin — to tell a story of the earth. A pendant that commands attention.",
    price: 2750.00,
    image: "/images/home/hero.png",
    images: ["/images/home/hero.png", "/images/home/hero.png", "/images/home/hero.png"],
    isSignature: false,
    isNewArrival: true,
    isBestSeller: false,
    categoryId: "pendants",
    createdAt: "2025-05-08",
    specs: [
      { label: "Gemstones", value: "Colombian Emerald" },
      { label: "Metal", value: "18k Yellow Gold" },
      { label: "Style", value: "Drop, Minimalist, Luxe" },
    ],
  },
  {
    id: 7,
    title: "Ruby Cluster Bangle",
    description: "Burmese Ruby Cluster Bangle – Rich Red Gemstones in Rose Gold",
    longDescription:
      "Burmese Rubies — prized for their <strong>pigeon-blood red</strong> hue — are clustered along this elegant rose gold bangle. Each stone is hand-selected for colour saturation, creating a piece that radiates warmth and passion.",
    price: 3100.00,
    image: "/images/home/hero.png",
    images: ["/images/home/hero.png", "/images/home/hero.png", "/images/home/hero.png"],
    isSignature: false,
    isNewArrival: false,
    isBestSeller: true,
    categoryId: "bangles",
    createdAt: "2025-05-05",
    specs: [
      { label: "Gemstones", value: "Burmese Ruby" },
      { label: "Metal", value: "18k Rose Gold" },
      { label: "Style", value: "Cluster, Statement, Luxe" },
    ],
  },
  {
    id: 8,
    title: "Alexandrite Solitaire Ring",
    description: "Colour-changing Alexandrite set in Platinum – Rare & Exceptional",
    longDescription:
      "One of the world's rarest gemstones, <strong>Alexandrite</strong> shifts from vivid green in daylight to rich red under incandescent light. Set as a solitaire in platinum, this ring is a collector's piece and a conversation starter.",
    price: 4500.00,
    image: "/images/home/hero.png",
    images: ["/images/home/hero.png", "/images/home/hero.png", "/images/home/hero.png"],
    isSignature: true,
    isNewArrival: false,
    isBestSeller: true,
    categoryId: "rings",
    createdAt: "2025-05-01",
    specs: [
      { label: "Gemstones", value: "Alexandrite" },
      { label: "Metal", value: "Platinum" },
      { label: "Style", value: "Solitaire, Rare, Collector's" },
    ],
  },
];

// Derived exports
export const signatureProducts = products
  .filter((p) => p.isSignature)
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  .slice(0, 12);

export const newArrivalProducts = products
  .filter((p) => p.isNewArrival)
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

export const bestSellerProducts = products
  .filter((p) => p.isBestSeller)
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
