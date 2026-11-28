import { useState, useEffect } from 'react';

interface ParallaxOptions {
  speed?: number;
  reverse?: boolean;
}

export const useParallax = ({ speed = 0.1, reverse = false }: ParallaxOptions = {}) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    // Check if window exists (client-side)
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        const scrollY = window.scrollY;
        const newOffset = reverse ? -scrollY * speed : scrollY * speed;
        setOffset(newOffset);
      };

      // Set initial value
      handleScroll();

      // Add event listener
      window.addEventListener('scroll', handleScroll);

      // Clean up
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [speed, reverse]);

  return offset;
};

export default useParallax; 