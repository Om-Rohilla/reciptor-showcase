'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { X, Check } from 'lucide-react';

const ProblemSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColumnRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);
  
  // Scroll animation setup
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Old way problems data
  const oldWayProblems = [
    {
      title: 'Lost Receipts',
      description: 'Paper receipts get lost, damaged, or fade over time, making warranty claims impossible.'
    },
    {
      title: 'Missed Returns',
      description: 'Forget when your return window closes? Too bad, you\'re stuck with that purchase.'
    },
    {
      title: 'Warranty Confusion',
      description: 'Keeping track of different warranty periods for multiple products is a nightmare.'
    }
  ];

  // Reciptor way solutions data
  const reciptorWaySolutions = [
    {
      title: 'Digital Backup',
      description: 'Every receipt is digitized and stored securely in the cloud, accessible anytime.'
    },
    {
      title: 'Smart Reminders',
      description: 'Get notified before return windows close or warranties expire.'
    },
    {
      title: 'Instant Access',
      description: 'Find any receipt in seconds with our powerful search and filtering.'
    }
  ];

  // Card animation variants with more dynamic effects
  const cardVariants = {
    hidden: (i: number) => ({
      opacity: 0, 
      y: 100,
      x: i % 2 === 0 ? -40 : 40,
      rotate: i % 2 === 0 ? -5 : 5,
      scale: 0.8
    }),
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      x: 0,
      rotate: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        delay: i * 0.2,
        duration: 0.7,
      }
    }),
    hover: {
      y: -8,
      scale: 1.03,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: { 
        type: "spring", 
        stiffness: 400, 
        damping: 10 
      }
    }
  };

  return (
    <section ref={sectionRef} id="problem" className="w-full pt-16 pb-8 md:pt-24 md:pb-12 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-800">
            The Receipt Problem
          </h2>
        </motion.div>

        {/* Dashed separator */}
        <div className="w-full border-t-2 border-dashed border-[#FF3B30]/60 mb-6 md:mb-8"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column: The Old Way */}
          <div ref={leftColumnRef}>
            <motion.h3 
              className="font-display text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              The Old Way
            </motion.h3>

            <div className="space-y-8">
              {oldWayProblems.map((problem, index) => (
                <motion.div 
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg border border-red-100 transition-all duration-300 transform-gpu"
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={cardVariants}
                >
                  <div className="flex items-start">
                    <div className="mt-1 flex-shrink-0 mr-4">
                      <div className="bg-red-100 p-2 rounded-full border border-red-200 shadow-sm">
                        <X className="h-5 w-5 text-red-500" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{problem.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{problem.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: The Reciptor Way */}
          <div ref={rightColumnRef}>
            <motion.h3 
              className="font-display text-2xl md:text-3xl font-bold text-[#FF3B30] mb-8 text-center"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              The Reciptor Way
            </motion.h3>

            <div className="space-y-8">
              {reciptorWaySolutions.map((solution, index) => (
                <motion.div 
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg border border-green-100 transition-all duration-300 transform-gpu"
                  custom={index + 3} // Offset to stagger differently than Old Way
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={cardVariants}
                >
                  <div className="flex items-start">
                    <div className="mt-1 flex-shrink-0 mr-4">
                      <div className="bg-green-100 p-2 rounded-full border border-green-200 shadow-sm">
                        <Check className="h-5 w-5 text-green-500" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-[#FF3B30] mb-2">{solution.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{solution.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection; 