import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="w-full bg-white">

      {/* ── Hero text ── */}
      <section className="w-full py-16 md:py-20 px-4 text-center">
        <h1 className="font-super text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900 mb-6 leading-tight">
          Contacts us
        </h1>
        <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed max-w-lg mx-auto mb-4">
          Have a question, special request, or need help choosing the perfect piece?<br />
          Our team is here to assist you every step of the way.
        </p>
        <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed max-w-2xl mx-auto mb-4">
          Whether it's about your order, customization, or product details, we're committed to
          providing a smooth and personal experience.
        </p>
        <p className="text-gray-500 text-sm md:text-[14px] leading-relaxed">
          Reach out to us we'd love to hear from you.
        </p>
      </section>

      {/* ── Split: image left, contact info right ── */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[480px] md:min-h-[540px]">
        {/* Left — image */}
        <div className="relative w-full aspect-3/4 md:aspect-auto md:h-full min-h-[320px] bg-[#1a1a1a]">
          <Image
            src="/images/contact.png"
            alt="Passione Jewelry"
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Right — contact details */}
        <div className="flex flex-col justify-center px-10 md:px-16 lg:px-20 py-14 md:py-0 bg-white">
          <p className="text-[13px] font-semibold text-gray-800 mb-5">Contact Us</p>

          <p className="text-gray-600 text-[13px] md:text-[14px] leading-relaxed mb-8 max-w-sm">
            We'd love to hear from you. Whether you have a question, a custom request, or need
            assistance, our team is here to help.
          </p>

          <div className="flex flex-col gap-6">
            <div>
              <p className="text-[13px] font-semibold text-gray-800 mb-1">Visit us:</p>
              <p className="text-[13px] text-gray-600">
                1807/11 Charoenkrung Soi 69, Yannawa, Bangkok 10120
              </p>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-gray-800 mb-1">Call us:</p>
              <a
                href="tel:+66990967686"
                className="text-[13px] text-gray-600 hover:text-gray-900 transition-colors"
              >
                +66 99 096 7686
              </a>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-gray-800 mb-1">Email:</p>
              <a
                href="mailto:passionsionejewelrydesigns@gmail.com"
                className="text-[13px] text-gray-600 hover:text-gray-900 transition-colors"
              >
                passionsionejewelrydesigns@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
