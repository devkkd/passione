import Image from "next/image";
import Link from "next/link";

const shopLinks = [
  { label: "All Jewelry",  href: "/products" },
  { label: "Rings",        href: "/products?category=rings" },
  { label: "Earrings",     href: "/products?category=earrings" },
  { label: "Pendants",     href: "/products?category=pendants" },
  { label: "Bangles",      href: "/products?category=bangles" },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "New Arrivals", href: "/new-arrival" },
];

const customerCareLinks = [
  { label: "Track My Order",      href: "#" },
  { label: "Returns & Exchanges", href: "#" },
  { label: "Sizing Guide",        href: "#" },
  { label: "Care Instructions",   href: "#" },
  { label: "FAQ",                 href: "faq" },
  { label: "Contact Us",          href: "/contact" },
];

const companyLinks = [
  { label: "Our Story",       href: "/our-story" },
  { label: "Happy Customer's", href: "/happy-customers" },
];

const legalLinks = [
  { label: "Privacy Policy",          href: "#" },
  { label: "Terms & Conditions",      href: "#" },
  { label: "Accessibility Statement", href: "#" },
  { label: "Product Safety",          href: "#" },
  { label: "Your Privacy Choices",    href: "#" },
];

const socialLinks = [
  { label: "Instagram",  href: "#" },
  { label: "X (Twitter)", href: "#" },
  { label: "Facebook",   href: "#" },
  { label: "YouTube",    href: "#" },
  { label: "Pinterest",  href: "#" },
];

const paymentMethods = ["VISA", "MC", "AMEX", "PAYPAL", "APPLE PAY"];

function FooterColumn({ heading, links }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-gray-400 mb-1">
        {heading}
      </p>
      {links.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className="text-[13px] text-gray-300 hover:text-white transition-colors duration-200"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#252322" }} className="w-full text-white">
      {/* Main link columns */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pt-16 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          <FooterColumn heading="Shop"          links={shopLinks} />
          <FooterColumn heading="Customer Care" links={customerCareLinks} />
          <FooterColumn heading="Company"       links={companyLinks} />
          <FooterColumn heading="Legal"         links={legalLinks} />
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10 mx-6 md:mx-10 lg:mx-16" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        {/* Left — copyright + payment */}
        <div className="flex flex-col gap-3">
          <p className="text-[12px] text-gray-400">
            © 2026 PASSIONE JEWELRY CO., LTD. · BANGKOK, THAILAND
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            {paymentMethods.map((method, i) => (
              <span key={method} className="flex items-center gap-2">
                <span className="text-[11px] text-gray-500 tracking-wide">{method}</span>
                {i < paymentMethods.length - 1 && (
                  <span className="text-gray-600 text-[10px]">|</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Center — PJ logo */}
        <div className="flex justify-center">
          <div className="relative w-14 h-14">
            <Image
              src="/images/home/PJ.svg"
              alt="Passione Jewelry logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Right — social links */}
        <div className="flex flex-wrap items-center gap-4 md:gap-5">
          {socialLinks.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="text-[12px] text-gray-400 hover:text-white transition-colors duration-200 tracking-wide"
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
