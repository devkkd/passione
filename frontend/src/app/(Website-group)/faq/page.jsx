"use client";

import { useState } from "react";

const faqData = [
  {
    category: "General",
    items: [
      {
        q: "What materials are your jewelry pieces made from?",
        a: "Our jewelry is crafted from high-quality materials, including sterling silver, gold, platinum, and a variety of gemstones. Specific details for each piece can be found in the product description.",
      },
      {
        q: "Are your gemstones natural or synthetic?",
        a: "We only use natural Gemstones only. Each product description specifies the type of gemstone used.",
      },
      {
        q: "Do you offer custom jewelry design services?",
        a: "Yes, we offer bespoke jewelry design services. Please contact our customer service team for more information and to schedule a consultation.",
      },
      {
        q: "How do I know my ring size?",
        a: "We provide a free home ring-sizer kit with every order. You can also visit our Bangkok atelier on Sukhumvit Rd for an in-person sizing. Our size guide covers Thai, US, UK, EU, and JP conversions.",
      },
    ],
  },
  {
    category: "Order and payment",
    items: [
      {
        q: "How can I place an order?",
        a: "You can place an order directly through our website. Simply add your desired items to the cart and proceed to checkout.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit cards, PayPal, and other secure payment methods.",
      },
      {
        q: "Is my payment information secure?",
        a: "Yes, we use secure encryption technology to ensure your payment information is protected.",
      },
      {
        q: "Can I modify or cancel my order after placing it?",
        a: "Orders can be modified or cancelled within 24 hours of placement. Please contact our customer service team as soon as possible if you need to make changes.",
      },
    ],
  },
  {
    category: "Shipping and Delivery",
    items: [
      {
        q: "Do you offer international shipping?",
        a: "Yes, we ship our jewelry worldwide. Shipping fees and times may vary depending on the destination.",
      },
      {
        q: "How long will it take to receive my order?",
        a: "Standard shipping usually takes 5–7 business days within the US and 10–14 business days for international orders. Expedited shipping options are also available at checkout.",
      },
      {
        q: "How can I track my order?",
        a: "Once your order has been dispatched, you will receive a tracking number via email. You can use this to monitor your delivery through our courier's website.",
      },
    ],
  },
  {
    category: "Care & Maintenance",
    items: [
      {
        q: "How should I care for my jewelry?",
        a: "To maintain the beauty of your jewelry, store it in a dry, cool place and avoid exposure to harsh chemicals. Clean your jewelry regularly with a soft cloth and store it in a jewelry box or pouch.",
      },
      {
        q: "Do you offer jewelry cleaning or repair services?",
        a: "Yes, we offer professional cleaning and repair services. Please contact our customer service team for more details and pricing.",
      },
      {
        q: "What is your return and exchange policy?",
        a: "We offer a 30-day return and exchange policy for unworn items in their original condition. Please contact our customer service team to initiate a return or exchange.",
      },
    ],
  },
];

// ─── Accordion item ───────────────────────────────────────────────────────────
function AccordionItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
      >
        <span className="text-[14px] font-semibold text-gray-900 leading-snug">
          {question}
        </span>
        <svg
          className={`w-4 h-4 shrink-0 text-gray-500 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Answer — smooth expand */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState(faqData[0].category);

  return (
    <div className="w-full bg-white py-16 md:py-20 px-4 md:px-10 lg:px-16">
      {/* Heading */}
      <div className="text-center mb-14">
        <h1 className="font-super text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900 mb-5 leading-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed max-w-xl mx-auto">
          A seamless experience is at the heart of everything we do.<br />
          Below you'll find answers to the most common inquiries about our craftsmanship, orders, and services.
        </p>
      </div>

      {/* Body: sidebar + content */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">

        {/* Sidebar */}
        <aside className="w-full md:w-[240px] shrink-0 border border-gray-200">
          {faqData.map((section) => (
            <button
              key={section.category}
              onClick={() => setActiveCategory(section.category)}
              className={`w-full text-left px-5 py-4 text-[13px] border-b border-gray-100 last:border-b-0 transition-colors ${
                activeCategory === section.category
                  ? "bg-gray-900 text-white font-semibold"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              {section.category}
            </button>
          ))}
        </aside>

        {/* Accordion content */}
        <div className="flex-1 min-w-0">
          {faqData
            .filter((s) => s.category === activeCategory)
            .map((section) => (
              <div key={section.category}>
                <h2 className="font-super text-2xl md:text-3xl font-normal text-gray-900 mb-4">
                  {section.category}
                </h2>
                <div>
                  {section.items.map((item, i) => (
                    <AccordionItem key={i} question={item.q} answer={item.a} />
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
