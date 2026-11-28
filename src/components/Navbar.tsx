'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import type { NavbarLogoRect } from '@/app/marketing/page'; // Import the interface

interface NavbarProps {
  setNavbarLogoX?: (x: number | null) => void; // For hero text alignment
  setNavbarLogoTargetRect?: (rect: NavbarLogoRect | null) => void;
  showAnimatedLogo?: boolean;
  logoTargetRect?: NavbarLogoRect | null; // For positioning, though may not be strictly needed if placed in flow
}

const Navbar: React.FC<NavbarProps> = ({ 
  setNavbarLogoX, 
  setNavbarLogoTargetRect,
  showAnimatedLogo,
  logoTargetRect 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const logoPlaceholderRef = useRef<HTMLDivElement>(null); // Ref for the logo placeholder
  const navItemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Navigation items (assuming NavItem and scrollToSection are defined elsewhere or simplified)
  const navItems = [
    { label: "Why Reciptor?", section: "problem" },
    { label: "How It Works", section: "solution" },
    { label: "Smart Features", section: "smart-features" },
    { label: "Need Help?", section: "faq" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    const reportPosition = () => {
      if (logoPlaceholderRef.current && setNavbarLogoTargetRect) {
        setNavbarLogoTargetRect(logoPlaceholderRef.current.getBoundingClientRect());
      }
      if (logoPlaceholderRef.current && setNavbarLogoX) { // Also update navbarLogoX if needed
        setNavbarLogoX(logoPlaceholderRef.current.getBoundingClientRect().left);
      }
    };

    reportPosition();
    window.addEventListener('resize', reportPosition);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', reportPosition);
    };
  }, [setNavbarLogoTargetRect, setNavbarLogoX]);

  // Set up intersection observer for each section
  useEffect(() => {
    const observerOptions = {
      root: null, // Use viewport as root
      rootMargin: '-80px 0px -20% 0px', // Adjust rootMargin to trigger when section is in view
      threshold: 0.1 // Trigger when at least 10% of the target is visible
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    navItems.forEach(item => {
      const element = document.getElementById(item.section);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // Handle clicking nav links
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, section: string) => {
    e.preventDefault();
    document.getElementById(section)?.scrollIntoView({behavior: 'smooth', block: 'start'});
    setActiveSection(section);
    setIsMobileMenuOpen(false); // Close mobile menu after click
  };

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isMobileMenuOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex justify-center transition-all duration-300 ${
        isScrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div
        className={`flex items-center justify-between px-4 sm:px-6 py-2 bg-white rounded-full shadow-lg ${
          isScrolled ? 'w-[90%] sm:w-[85%] max-w-5xl' : 'w-[95%] sm:w-[90%] max-w-6xl'
        } transition-all duration-300`}
      >
        {/* Logo Placeholder - Adjust size to 32x32 */}
        <div 
          ref={logoPlaceholderRef} 
          className="flex items-center justify-center w-[32px] h-[32px] mr-2 cursor-pointer"
          onClick={() => {
            // Scroll to hero section smoothly
            document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setIsMobileMenuOpen(false); // Close mobile menu if open
          }}
        >
          <AnimatePresence>
            {showAnimatedLogo && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.7, y: -10 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="flex items-center"
              >
                {/* Navbar logo also 32x32 */}
                <Image src="/logo.svg" alt="Reciptor Logo" width={32} height={32} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Centered navigation - Desktop */}
        <div className="hidden md:flex flex-1 justify-center items-center">
          <div className="flex space-x-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.section;
              return (
                <Link
                  key={item.section}
                  href={`#${item.section}`}
                  scroll={false}
                  ref={(el) => {
                    // Just store the reference without returning anything
                    navItemRefs.current[item.section] = el;
                  }}
                  onClick={(e) => handleNavClick(e, item.section)}
                  className={`relative text-base font-medium transition-colors duration-300 ${
                    isActive ? 'text-[#FF3B30]' : 'text-gray-700 hover:text-[#FF3B30]'
                  }`}
                >
                  {item.label}
                  <motion.span 
                    className="absolute -bottom-1 left-0 h-0.5 bg-[#FF3B30]"
                    initial={false}
                    animate={{
                      width: isActive ? '100%' : '0%',
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 20
                    }}
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Auth Buttons - Desktop */}
        <div className="hidden md:flex items-center space-x-3">
          <Link
            href="/auth/login"
            className="text-gray-700 hover:text-[#FF3B30] text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition-all duration-300"
          >
            Sign In
          </Link>
          <Link
            href="/auth/signup"
            className="bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] hover:from-[#FF6B5B] hover:to-[#FF3B30] text-white text-sm font-semibold px-6 py-2.5 rounded-lg shadow-md shadow-red-500/30 hover:shadow-lg hover:shadow-red-500/40 transition-all duration-300 transform hover:scale-105"
          >
            Get Started
          </Link>
        </div>

        {/* Hamburger Button - Mobile */}
        <button 
          className="md:hidden ml-auto flex items-center justify-center focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-[#FF3B30]" />
          ) : (
            <Menu className="h-6 w-6 text-[#FF3B30]" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-[75%] max-w-sm bg-white shadow-lg p-6 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-end mb-6">
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 focus:outline-none text-[#FF3B30]"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              {/* Mobile Navigation Items */}
              <div className="space-y-4 mb-8">
                {navItems.map((item) => {
                  const isActive = activeSection === item.section;
                  return (
                    <Link
                      key={item.section}
                      href={`#${item.section}`}
                      scroll={false}
                      onClick={(e) => handleNavClick(e, item.section)}
                      className={`block py-2 px-4 rounded-lg transition-colors duration-300 ${
                        isActive 
                          ? 'bg-[#FF3B30]/10 text-[#FF3B30]' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
              
              {/* Auth Buttons - Mobile */}
              <div className="space-y-3">
                <Link
                  href="/auth/login"
                  className="block w-full text-center py-3 px-4 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-300"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/signup"
                  className="block w-full text-center bg-[#FF3B30] text-white py-3 px-4 rounded-lg font-mono shadow-md hover:bg-[#FF3B30]/90 transition-colors duration-300"
                >
                  Sign Up
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
 