'use client';

import { ReactNode, InputHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface AnimatedInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: ReactNode;
  delay?: number;
}

export const AnimatedInput = ({
  label,
  error,
  icon,
  delay = 0,
  ...props
}: AnimatedInputProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: delay, 
        ease: [0.22, 1, 0.36, 1] 
      }}
    >
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      
      <motion.div 
        className={`flex items-center border ${error ? 'border-red-500' : 'border-gray-300'} rounded-lg px-3 py-2 focus-within:border-primary transition-all duration-150`}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        {icon && (
          <div className={`mr-2 ${error ? 'text-red-500' : 'text-gray-400'}`}>
            {icon}
          </div>
        )}
        
        <input
          className="flex-1 outline-none bg-transparent text-sm text-black"
          {...props}
        />
      </motion.div>
      
      {error && (
        <motion.p 
          className="mt-1 text-xs text-red-500"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
};

export default AnimatedInput; 