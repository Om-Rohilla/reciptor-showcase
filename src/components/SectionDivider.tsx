import React from 'react';

interface SectionDividerProps {
  className?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ className = '' }) => {
  return (
    <div className={`w-full max-w-6xl mx-auto px-4 sm:px-6 ${className}`}>
      <div className="w-full border-t-2 border-dashed border-[#FF3B30]/60 my-5 md:my-8"></div>
    </div>
  );
};

export default SectionDivider; 