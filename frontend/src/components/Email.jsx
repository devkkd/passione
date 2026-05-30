"use client";

import { useState } from "react";

export default function Email() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: wire up to API
    setSubmitted(true);
  };

  return (
    <section
      className="w-full py-16 md:py-20 px-6 md:px-10 lg:px-16 bg bg-white"
      
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
        {/* Left — text */}
        <div className="flex flex-col gap-3">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-black">
            Join the Passione
          </p>
          <h2 className="font-super text-3xl md:text-4xl font-normal text-black leading-tight">
            Inspired by nature, Reserved for you
          </h2>
          <p className="text-[13px] text-black mt-1">
            By Subscribing, You Agree To Receive Curated Communications From Us.
          </p>
        </div>

        {/* Right — form */}
        <div className="w-full md:w-auto md:min-w-[420px] lg:min-w-[500px]">
          {submitted ? (
            <p className="text-[#2e1f05] font-semibold text-sm">
              Thank you for subscribing!
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex items-stretch gap-0"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="flex-1 bg-transparent border-b border-[#a07c30] text-[#2e1f05] placeholder-[#a07c30] text-sm px-0 py-2 outline-none focus:border-[#2e1f05] transition-colors duration-200"
              />
              <button
                type="submit"
                className="ml-4 px-6 py-2 text-white text-sm font-medium tracking-wide transition-opacity duration-200 hover:opacity-90 shrink-0"
                style={{
                  background: "linear-gradient(180deg, #C9A84C 0%, #785F1D 100%)",
                }}
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
