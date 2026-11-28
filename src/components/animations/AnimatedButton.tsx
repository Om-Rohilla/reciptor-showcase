'use client';

import { ReactNode, ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface AnimatedButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 
  'onAnimationStart' | 'onAnimationEnd' | 'onDragStart' | 'onDragEnd' | 'onDrag'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  loadingText?: string;
  loadingIcon?: ReactNode;
  icon?: ReactNode;
  fullWidth?: boolean;
  delay?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AnimatedButton = ({
  children,
  variant = 'primary',
  loading = false,
  loadingText = 'Loading...',
  loadingIcon,
  icon,
  fullWidth = false,
  delay = 0,
  size = 'md',
  className = '',
  ...props
}: AnimatedButtonProps) => {
  // Base classes
  const baseClasses = 'font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-150 disabled:cursor-not-allowed flex items-center justify-center font-mono';
  
  // Size classes
  const sizeClasses = {
    sm: 'py-2 px-3 text-sm',
    md: 'py-3 px-4 text-base',
    lg: 'py-4 px-6 text-lg',
  };
  
  // Variant classes
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-primary/90 focus:ring-primary disabled:opacity-70',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400 disabled:opacity-70',
    outline: 'bg-transparent text-primary border border-primary hover:bg-primary/5 focus:ring-primary disabled:opacity-70',
  };
  
  // Width class
  const widthClass = fullWidth ? 'w-full' : '';
  
  // Combined classes
  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${className}`;
  
  return (
    <motion.button
      {...props}
      disabled={loading || props.disabled}
      className={combinedClasses}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4,
        delay: delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ 
        scale: loading || props.disabled ? 1 : 1.02,
        transition: { duration: 0.1 }
      }}
      whileTap={{ 
        scale: loading || props.disabled ? 1 : 0.98,
        transition: { duration: 0.1 }
      }}
    >
      {loading ? (
        <>
          {loadingIcon || (
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          )}
          {loadingText}
        </>
      ) : (
        <>
          {icon && <span className="mr-2">{icon}</span>}
          {children}
        </>
      )}
    </motion.button>
  );
};

export default AnimatedButton; 