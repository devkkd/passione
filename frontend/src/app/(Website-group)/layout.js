import Header from "@/components/Header";
import Email from "@/components/Email";
import Footer from "@/components/Footer";
import React from "react";

export default function WebsiteLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen w-full relative">
      <Header />
      <div className="flex-grow">
        {children}
      </div>
      <Email />
      <Footer />
    </div>
  );
}