'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  threshold?: number;
  from?: 'bottom' | 'left' | 'right' | 'top';
  amount?: number;
  once?: boolean;
  style?: React.CSSProperties;
}

export const FadeIn = ({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  threshold = 0.2,
  from = 'bottom',
  amount = 30,
  once = true,
  style = {},
}: FadeInProps) => {
  const [ref, inView] = useInView({
    triggerOnce: once,
    threshold,
  });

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

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ 
        opacity: 0,
        ...getDirection(),
      }}
      animate={{ 
        opacity: inView ? 1 : 0,
        x: inView ? 0 : getDirection().x,
        y: inView ? 0 : getDirection().y,
      }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn; 