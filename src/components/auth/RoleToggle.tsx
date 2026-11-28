'use client';

import { motion } from 'framer-motion';

interface RoleToggleProps {
  activeRole: 'user' | 'retailer';
  onRoleChange: (role: 'user' | 'retailer') => void;
}

export const RoleToggle: React.FC<RoleToggleProps> = ({ activeRole, onRoleChange }) => {
  return (
    <div className="relative flex p-1.4 bg-[#FF3B30] rounded-full w-full max-w-[400px] mx-auto mb-10">
      <motion.div
        className="absolute inset-y-1.5 rounded-full bg-white shadow-sm"
        initial={false}
        animate={{
          x: activeRole === 'user' ? '2px' : 'calc(100% - 2px)',
          width: 'calc(50% - 2px)',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
      <button
        onClick={() => onRoleChange('user')}
        className={`relative flex-1 px-8 py-3.5 text-lg font-semibold rounded-full transition-colors duration-200 ${
          activeRole === 'user' ? 'text-[#FF3B30]' : 'text-white hover:text-white/90'
        }`}
      >
        User
      </button>
      <button
        onClick={() => onRoleChange('retailer')}
        className={`relative flex-1 px-8 py-3.5 text-lg font-semibold rounded-full transition-colors duration-200 ${
          activeRole === 'retailer' ? 'text-[#FF3B30]' : 'text-white hover:text-white/90'
        }`}
      >
        Retailer
      </button>
    </div>
  );
}; 