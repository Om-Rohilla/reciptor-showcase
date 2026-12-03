'use client'; // Ensure client component for useEffect and useRef
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react'; // Import hooks
import { motion, useScroll, useTransform } from 'framer-motion'; // Import motion and additional hooks
import ScrollingReceipt from '@/components/receipt/ScrollingReceipt'; // Corrected import path
import type { NavbarLogoRect } from '@/app/marketing/page'; // Import the interface

interface HeroSectionProps {
  navbarLogoX: number | null;
  setIsHeroLogoScrolledPast: (isPast: boolean) => void;
  isHeroLogoScrolledPast: boolean;
  navbarLogoTargetRect: NavbarLogoRect | null;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ 
  navbarLogoX,
  setIsHeroLogoScrolledPast,
  isHeroLogoScrolledPast,
  navbarLogoTargetRect 
}) => {
  const containerRef = useRef<HTMLDivElement>(null); // Ref for the overall container of the two columns
  const sectionRef = useRef<HTMLElement>(null);
  const heroLogoRef = useRef<HTMLDivElement>(null); // Ref for the hero logo's div
  const heroLogoTriggerRef = useRef<HTMLDivElement>(null); // Invisible trigger for IntersectionObserver

  const [containerOffsetLeft, setContainerOffsetLeft] = useState(0);
  const [heroLogoInitialRect, setHeroLogoInitialRect] = useState<DOMRect | null>(null);

  // Add scroll animation hooks
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });
  
  // Create scroll-based animations
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 0.05]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0.9]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, 30]);

  useEffect(() => {
    const calculateOffsets = () => {
      if (containerRef.current) {
        setContainerOffsetLeft(containerRef.current.getBoundingClientRect().left);
      }
      if (heroLogoRef.current && !heroLogoInitialRect) { // Capture initial rect once
        setHeroLogoInitialRect(heroLogoRef.current.getBoundingClientRect());
      }
    };
    calculateOffsets();
    window.addEventListener('resize', calculateOffsets);
    return () => window.removeEventListener('resize', calculateOffsets);
  }, [heroLogoInitialRect]); // Rerun if initial rect changes (though it shouldn't after first capture)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroLogoScrolledPast(!entry.isIntersecting);
      },
      { 
        rootMargin: '-70px 0px 0px 0px', // Adjust rootMargin: top margin should be around navbar height
        threshold: 0 // Triggers as soon as it starts to exit/enter this margin
      }
    );
    const currentTrigger = heroLogoTriggerRef.current;
    if (currentTrigger) {
      observer.observe(currentTrigger);
    }
    return () => {
      if (currentTrigger) {
        observer.unobserve(currentTrigger);
      }
    };
  }, [setIsHeroLogoScrolledPast]);

  const leftColumnStyle: React.CSSProperties = {};
  if (navbarLogoX !== null && containerRef.current) {
    // The left column's effective marginLeft to align with navbarLogoX
    leftColumnStyle.marginLeft = `${navbarLogoX - containerOffsetLeft}px`;
  }

  // Animation for the Hero Logo
  const heroLogoAnimation = {
    x: 0, y: 0, scale: 1, opacity: 1
  };

  if (isHeroLogoScrolledPast && navbarLogoTargetRect && heroLogoInitialRect) {
    // Calculate target X and Y relative to the heroLogoRef's PARENT (the left column div)
    // This is because Framer motion's x, y are relative to the element's normal flow position.
    const parentRect = heroLogoRef.current?.parentElement?.getBoundingClientRect();

    if (parentRect) {
        heroLogoAnimation.x = navbarLogoTargetRect.x - parentRect.left;
        heroLogoAnimation.y = navbarLogoTargetRect.y - parentRect.top;
        heroLogoAnimation.scale = navbarLogoTargetRect.width / heroLogoInitialRect.width; // Assumes logo is square, or use width
        heroLogoAnimation.opacity = 0; // Hero logo fades out as it reaches target
    }
  }

  // Text entrance animation variants - optimized for performance
  const containerAnimation = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        when: "beforeChildren",
        staggerChildren: 0.1, // Reduced stagger time
        ease: "easeOut",
        duration: 0.3 // Faster animation
      }
    }
  };

  const itemAnimation = {
    hidden: { y: 10, opacity: 0 }, // Reduced movement distance
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        ease: "easeOut",
        duration: 0.2 // Faster animation
      }
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="hero" 
      className="w-full min-h-[calc(100vh-120px)] flex flex-col justify-center items-center py-12 md:py-20 font-sans relative z-10"
    >
      {/* Subtle background with scroll effect */}
      <motion.div 
        className="absolute inset-0 bg-[#FF3B30]/5 rounded-3xl"
        style={{ opacity: backgroundOpacity }}
      />
      
      <div ref={containerRef} className="w-[95%] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center mt-6 md:mt-10"
          style={{ 
            y: contentY,
            opacity: contentOpacity
          }}
        >
          {/* Left Column: Text Content */}
          <motion.div 
            style={leftColumnStyle} 
            className="text-left relative order-2 md:order-1"
            variants={containerAnimation}
            initial="hidden"
            animate="visible"
          >
            {/* Invisible trigger element for IntersectionObserver, placed above the logo */}
            <div ref={heroLogoTriggerRef} style={{ position: 'absolute', top: '-20px', height: '1px', width: '1px' }} />

            {/* Hero Logo and Brand Name */}
            <motion.div
              ref={heroLogoRef}
              className="flex flex-row items-center justify-center md:justify-start mb-6 md:mb-8 relative z-20" // z-20 to be above other hero text if needed during animation
              animate={heroLogoAnimation}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <Image 
                src="/logo.svg" 
                alt="Reciptor Logo" 
                width={60} // Consider adjusting if needed based on image content
                height={60} // Consider adjusting if needed based on image content
                className="mr-3" // Adjusted margin for closer proximity
              />
              <h2 className="font-display text-4xl font-bold md:text-4xl text-[#FF3B30]">RECIPTOR</h2>
            </motion.div>

            {/* Coming Soon Badge */}
            <motion.div 
              className="flex justify-center md:justify-start mb-8 md:mb-10"
              variants={itemAnimation}
            >
              <span className="text-xs font-semibold text-[#FF3B30] border-2 border-[#FF3B30] rounded-full px-5 py-2 tracking-wider uppercase shadow-sm hover:shadow-md hover:bg-[#FF3B30] hover:text-white transition-all duration-300 cursor-default backdrop-blur-sm bg-white/50">
                ✨ Coming Soon
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div 
              className="mb-8 md:mb-10 text-center md:text-left"
              variants={itemAnimation}
            >
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                Lost Receipts?
              </h1>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#FF3B30] leading-tight mt-1">
                Missed Warranty Claims?
              </h1>
            </motion.div>

            {/* Dashed Separator */}
            <motion.div 
              className="w-full border-t-2 border-dashed border-[#FF3B30] my-10 md:my-12"
              variants={itemAnimation}
            />

            {/* Description Paragraph */}
            <motion.p 
              className="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl mx-auto md:mx-0 text-center md:text-left mb-10"
              variants={itemAnimation}
            >
              Reciptor is an <span className="font-semibold text-[#FF3B30]">AI-powered platform</span> that helps you organize, track, and manage all your product receipts and warranties in one secure place.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              variants={itemAnimation}
            >
              <Link
                href="/auth/signup"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] text-white font-semibold rounded-xl shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 transition-all duration-300 hover:scale-105"
              >
                Get Started Free
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="#solution"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-[#FF3B30] hover:text-[#FF3B30] transition-all duration-300 hover:shadow-md"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Watch Demo
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="mt-12 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6 text-sm text-gray-500"
              variants={itemAnimation}
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Free to use</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Secure & Private</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 7H7v6h6V7z" />
                  <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">AI-Powered</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Scrolling Receipt */}
          <div className="flex justify-center items-center w-full order-1 md:order-2 mb-4 md:mb-0">
            {/* Modernized wrapper for the receipt */}
            <div className="w-full max-w-[280px] sm:max-w-md relative">
              {/* Subtle glow effect behind receipt */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#FF3B30]/20 to-transparent rounded-3xl blur-2xl opacity-70" />
              
              <ScrollingReceipt />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection; 