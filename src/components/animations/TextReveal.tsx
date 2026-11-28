'use client';

import { motion } from 'framer-motion';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
  type?: 'words' | 'chars';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
}

export const TextReveal = ({
  text,
  className = '',
  delay = 0,
  staggerDelay = 0.08,
  type = 'words',
  as: Component = 'span',
}: TextRevealProps) => {
  const items = type === 'words' ? text.split(' ') : text.split('');
  const separator = type === 'words' ? ' ' : '';

  return (
    <Component className={`inline-block overflow-hidden ${className}`}>
      {items.map((item, i) => (
        <motion.span
          key={i}
          className="inline-block"
          style={{ marginRight: type === 'words' ? '0.25em' : '' }}
          variants={{
            hidden: { y: 40, opacity: 0 },
            visible: { 
              y: 0, 
              opacity: 1,
              transition: { 
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: delay + (staggerDelay * i)
              }
            }
          }}
          initial="hidden"
          animate="visible"
        >
          {item}{type === 'chars' && i !== items.length - 1 ? separator : ''}
        </motion.span>
      ))}
    </Component>
  );
};

export default TextReveal; 