import { useState, useEffect } from 'react';

export const useMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if window exists (client-side)
    if (typeof window !== 'undefined') {
      const checkMobile = () => {
        setIsMobile(window.innerWidth < breakpoint);
      };

      // Set initial value
      checkMobile();

      // Add event listener
      window.addEventListener('resize', checkMobile);

      // Clean up
      return () => window.removeEventListener('resize', checkMobile);
    }
  }, [breakpoint]);

  return isMobile;
};

export default useMobile; 
 