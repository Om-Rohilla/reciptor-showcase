'use client';

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Receipt, Shield, Calendar } from "lucide-react";

// Performance-optimized animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 20 }, // Removed rotateZ for better performance
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.4, // Faster animation
      ease: "easeOut", // Simpler easing function
      when: "beforeChildren",
      staggerChildren: 0.05 // Reduced stagger time
    }
  }
};

const sectionVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.2, ease: "easeOut" } // Faster, simpler animation
  }
};

// Simplified text reveal animation
const textReveal = {
  hidden: { width: "0%" },
  visible: { 
    width: "100%",
    transition: { duration: 0.6, ease: "easeOut", delay: 0.1 } // Faster, shorter delay
  }
};

interface ReceiptLineProps {
  label: string;
  value: string;
  isTotal?: boolean;
}

const ReceiptLine: React.FC<ReceiptLineProps> = ({ label, value, isTotal }) => {
  return (
    <motion.div 
      className={`flex justify-between items-center ${isTotal ? 'font-bold text-lg border-t border-dashed border-gray-400 pt-3 mt-3' : ''}`}
      variants={sectionVariants}
    >
      <span className="text-black">{label}</span>
      <span className="text-black">{value}</span>
    </motion.div>
  );
};

const ScrollingReceipt: React.FC = () => {
  const receiptRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Add parallax effect based on scroll
  const { scrollYProgress } = useScroll({
    target: receiptRef,
    offset: ["start end", "end start"]
  });
  
  // Transform values for parallax effect
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const rotate = useTransform(scrollYProgress, [0, 1], [2, -2]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.02, 0.98]);
  
  // Lighter floating animation for better performance
  const floatingAnimation = {
    y: [0, -5, 0], // Reduced movement
    transition: {
      duration: 3, // Faster animation
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut"
    }
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Paper texture overlay for a more realistic receipt look */}
      <div className="absolute inset-0 bg-[radial-gradient(#00000010_1px,transparent_1px)] [background-size:4px_4px] mix-blend-overlay opacity-30 rounded-xl pointer-events-none z-10"></div>
      
      <motion.div
        ref={receiptRef}
        className="scrolling-receipt font-mono text-sm bg-white p-6 rounded-xl shadow-xl border-2 border-[#FF3B30] transition-all duration-500 max-w-sm mx-auto hover:shadow-2xl"
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div 
          className="text-center mb-6 border-b border-dashed border-gray-300 pb-4"
          variants={sectionVariants}
        >
          <div className="font-bold text-xl flex items-center justify-center text-[#FF3B30]">
            <Receipt className="h-6 w-6 mr-2" />
            <motion.div className="overflow-hidden inline-block">
              <motion.span 
                className="typing-effect inline-block"
                variants={textReveal}
              >
                RECIPTOR STORE
              </motion.span>
            </motion.div>
          </div>
          <div className="mt-2 text-black">123 Digital Avenue</div>
          <div className="text-black">New Delhi, XX00XX</div>
          <div className="text-black">Tel: +91 12345XXXXX</div>
          <div className="text-xs mt-3 text-black">
            01/01/20XX 12:00:00 PM
          </div>
          <div className="text-xs mt-1 text-black">BILL #: RCP-2025-0406-123456</div>
        </motion.div>

        <motion.div 
          className="space-y-3"
          variants={sectionVariants}
        >
          <ReceiptLine label="Smart Home Hub" value="₹14,999" />
          <ReceiptLine label="Smart Sensors (3-pack)" value="₹3,499" />
          <ReceiptLine label="Extended Warranty" value="₹1,999" />
          <ReceiptLine label="Premium Support" value="₹999" />
          <motion.div 
            className="pt-3 mt-3 border-t border-dashed border-gray-300"
            variants={sectionVariants}
          >
              <ReceiptLine label="Subtotal" value="₹24,720" />
              <ReceiptLine label="GST (18%)" value="₹3,869" />
          </motion.div>
          <ReceiptLine label="Total" value="₹29,170" isTotal={true} />
        </motion.div>

        <motion.div 
          className="mt-6 text-center"
          variants={sectionVariants}
        >
          <div className="text-[#FF3B30] font-bold">*** THANK YOU FOR CHOOSING RECIPTOR ***</div>
          <div className="text-xs mt-2 text-gray-600">Never lose a receipt again with our AI-powered tracking</div>
          <div className="text-xs text-gray-600">www.reciptor.com</div>
        </motion.div>

        <motion.div 
          className="mt-6 border-t border-dashed border-gray-300 pt-4"
          variants={sectionVariants}
        >
          <div className="text-center font-bold flex items-center justify-center text-[#FF3B30]">
            <Shield className="h-4 w-4 mr-2" />
            <span>WARRANTY INFORMATION</span>
          </div>
          <div className="text-xs mt-2 text-gray-600 text-left">
            This receipt serves as your warranty proof. Scan with Reciptor app to
            automatically track warranty periods and get reminders before they
            expire.
          </div>
          <div className="mt-3 h-2 w-full bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-[#FF3B30] rounded-full" 
              initial={{ width: "0%" }}
              animate={{ width: "65%" }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 1 }}
            />
          </div>
          <div className="font-mono text-xs mt-1 text-gray-500 text-left">632 days remaining</div>
        </motion.div>

        <motion.div 
          className="mt-6 border-t border-dashed border-gray-300 pt-4"
          variants={sectionVariants}
        >
          <div className="text-center font-bold flex items-center justify-center text-[#FF3B30]">
            <Calendar className="h-4 w-4 mr-2" />
            <span>RETURN POLICY</span>
          </div>
          <div className="text-xs mt-2 text-gray-600 text-left">
            Items can be returned within 30 days with original receipt. No more
            lost receipts with Reciptor!
          </div>
        </motion.div>
        
        {/* Added decorative elements */}
        <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-white rounded-full border-2 border-[#FF3B30] -z-10"></div>
        <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-white rounded-full border-2 border-[#FF3B30] -z-10"></div>
      </motion.div>
    </div>
  );
};

export default ScrollingReceipt; 