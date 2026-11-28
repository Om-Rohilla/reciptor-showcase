'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export const CTASection = () => {
  return (
    <section id="cta" className="w-full py-16 md:py-24 bg-gradient-to-b from-white to-[#FF3B30]/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Unlock the Power of Reciptor Today!
          </h2>
          <p className="text-base sm:text-lg mb-6 text-gray-600 max-w-2xl mx-auto">
            Get instant access to your digital warranties and receipts.
            <span className="hidden sm:inline"><br /></span>
            <span className="sm:hidden"> </span>
            Sign up to start managing everything effortlessly.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(255, 59, 48, 0.2)" }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full sm:w-auto"
            >
              <Link 
                href="/auth/signup" 
                className="inline-block w-full sm:w-auto bg-[#FF3B30] text-white font-bold px-8 py-4 rounded-xl shadow-lg border-2 border-[#FF3B30] hover:bg-[#FF3B30]/90 transition-all duration-300"
              >
                Get Started
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection; 