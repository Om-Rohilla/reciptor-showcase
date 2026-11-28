'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  staggerDelay?: number;
  threshold?: number;
  once?: boolean;
}

export const StaggerContainer = ({
  children,
  className = '',
  delay = 0,
  staggerDelay = 0.1,
  threshold = 0.2,
  once = true,
}: StaggerContainerProps) => {
  const [ref, inView] = useInView({
    triggerOnce: once,
    threshold,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
        ease: [0.22, 1, 0.36, 1],
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({
  children,
  className = '',
  delay = 0,
  from = 'bottom',
  amount = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: 'bottom' | 'left' | 'right' | 'top';
  amount?: number;
}) => {
  const getDirection = () => {
    switch (from) {
      case 'left':
        return { x: -amount, y: 0 };
      case 'right':
        return { x: amount, y: 0 };
      case 'top':
        return { x: 0, y: -amount };
      default:
        return { x: 0, y: amount };
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      ...getDirection(),
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }
    }
  };

  return (
    <motion.div
      className={className}
      variants={itemVariants}
    >
      {children}
    </motion.div>
  );
};

export default StaggerContainer; 