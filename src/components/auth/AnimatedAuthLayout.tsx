'use client';

import { motion } from 'framer-motion';

interface AnimatedAuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export const AnimatedAuthLayout = ({ title, subtitle, children }: AnimatedAuthLayoutProps) => {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-[#f8f8f8]">
      <div className="w-full max-w-[600px]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1 className="text-5xl font-bold mb-3">
            <span className="text-gray-900">{title}</span>
          </h1>
          <p className="text-gray-600 text-lg">{subtitle}</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {children}
        </motion.div>
      </div>
    </main>
  );
};
