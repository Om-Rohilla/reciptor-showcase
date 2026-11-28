'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import DotGridBackground from '@/components/background/DotGridBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SectionDivider from '@/components/SectionDivider';

const ProblemSection = dynamic(() => import('@/components/ProblemSection'), { ssr: false });
const HowItWorksSection = dynamic(() => import('@/components/HowItWorksSection'), { ssr: false });
const FeaturesSection = dynamic(() => import('@/components/FeaturesSection'), { ssr: false });
const CTASection = dynamic(() => import('@/components/CTASection'), { ssr: false });
const FAQSection = dynamic(() => import('@/components/FAQSection'), { ssr: false });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: false });

export interface NavbarLogoRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function MarketingPage() {
  const [navbarLogoX, setNavbarLogoX] = useState<number | null>(null);
  const [isHeroLogoScrolledPast, setIsHeroLogoScrolledPast] = useState(false);
  const [navbarLogoTargetRect, setNavbarLogoTargetRect] = useState<NavbarLogoRect | null>(null);

  return (
    <div className="relative min-h-screen flex flex-col">
      <DotGridBackground />

      <div className="relative z-10 flex flex-col flex-1">
        <Navbar
          setNavbarLogoX={setNavbarLogoX}
          setNavbarLogoTargetRect={setNavbarLogoTargetRect}
          showAnimatedLogo={isHeroLogoScrolledPast}
          logoTargetRect={navbarLogoTargetRect}
        />
        <main className="flex-1 flex flex-col">
          <HeroSection
            navbarLogoX={navbarLogoX}
            setIsHeroLogoScrolledPast={setIsHeroLogoScrolledPast}
            isHeroLogoScrolledPast={isHeroLogoScrolledPast}
            navbarLogoTargetRect={navbarLogoTargetRect}
          />
          <SectionDivider />
          <ProblemSection />
          <SectionDivider />
          <HowItWorksSection />
          <SectionDivider />
          <FeaturesSection />
          <SectionDivider />
          <CTASection />
          <SectionDivider />
          <FAQSection />
          <SectionDivider />
          <Footer />
        </main>
      </div>
    </div>
  );
} 