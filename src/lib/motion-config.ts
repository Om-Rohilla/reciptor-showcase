// Optimized motion configuration for better performance
// Respects user's reduced motion preferences

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3, ease: "easeOut" }
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.2 }
};

export const staggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
};

export const staggerItem = {
  initial: { opacity: 0, y: 10 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.2 }
  }
};

// Reduced motion variants
export const reducedMotionFadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.1 }
};

// Button animation
export const buttonTap = {
  whileTap: { scale: 0.98 },
  transition: { duration: 0.1 }
};

// Card hover animation
export const cardHover = {
  whileHover: { y: -2, scale: 1.01 },
  transition: { duration: 0.15, ease: "easeOut" }
};

// Prefers reduced motion check
export function getMotionConfig() {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return {
      initial: false,
      animate: false,
      exit: false,
      transition: { duration: 0 }
    };
  }
  return {};
}

