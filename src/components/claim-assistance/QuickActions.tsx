'use client';

import { FileText, Clock, Upload, Headset } from 'lucide-react';
import { motion } from 'framer-motion';
import type { QuickActions as QuickActionsProps } from '@/types/claims';

export const QuickActions = ({
  onFileNew,
  onCheckStatus,
  onUpload,
  onContact,
}: QuickActionsProps) => {
  const actions = [
    {
      label: 'File New Claim',
      icon: FileText,
      onClick: onFileNew,
      primary: true,
    },
    {
      label: 'Check Claim Status',
      icon: Clock,
      onClick: onCheckStatus,
    },
    {
      label: 'Upload Documents',
      icon: Upload,
      onClick: onUpload,
    },
    {
      label: 'Contact Support',
      icon: Headset,
      onClick: onContact,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {actions.map((action) => (
        <motion.button
          key={action.label}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={action.onClick}
          className={`
            flex items-center gap-3 p-4 rounded-lg w-full transition-colors
            ${action.primary
              ? 'bg-[#FF3B30] text-white hover:bg-[#FF6B5B]'
              : 'bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
            }
          `}
        >
          <action.icon className={`w-5 h-5 ${action.primary ? 'text-white' : 'text-[#FF3B30]'}`} />
          <span className="font-medium">{action.label}</span>
        </motion.button>
      ))}
    </div>
  );
}; 