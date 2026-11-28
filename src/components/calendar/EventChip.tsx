'use client';

import { CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { EventChipProps } from '@/types/calendar';

export const EventChip = ({ event, isCompact = false }: EventChipProps) => {
  const getEventStyles = () => {
    return event.type === 'active'
      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
  };

  const getEventIcon = () => {
    return event.type === 'active' ? (
      <CheckCircle className="w-4 h-4 shrink-0" />
    ) : (
      <AlertCircle className="w-4 h-4 shrink-0" />
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        flex items-center gap-1 text-sm rounded-md p-1 mb-1
        ${getEventStyles()}
        ${isCompact ? 'text-xs' : 'text-sm'}
        hover:opacity-90 transition-opacity cursor-pointer
      `}
      title={`${event.productName} - Expires in ${event.daysUntilExpiry} days`}
    >
      {getEventIcon()}
      <span className="truncate">
        {event.productName}
        {!isCompact && event.daysUntilExpiry > 0 && (
          <span className="ml-1 opacity-75">
            • {event.daysUntilExpiry}d
          </span>
        )}
      </span>
    </motion.div>
  );
};
