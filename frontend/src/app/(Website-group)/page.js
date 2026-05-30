import React from 'react';
import HeroSection from '@/components/HeroSection';
import Signature from '@/components/Signature';
import Category from '@/components/Category';
import PetalAndStone from '@/components/PetalANDstone';
import Testimonials from '@/components/testimonials';

export default function Page() {
  return (
    <>
      <HeroSection />
      <Signature />
      <Category />
      <PetalAndStone />
      <Testimonials />
    </>
  );
}
