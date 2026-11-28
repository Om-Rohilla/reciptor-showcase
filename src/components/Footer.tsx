'use client';

import { motion } from 'framer-motion';

export const Footer = () => {
  return (
    <footer className="w-full py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-600">© {new Date().getFullYear()} Reciptor. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 