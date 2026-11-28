'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { differenceInDays } from 'date-fns';

interface WarrantyProgressProps {
  purchaseDate: Date;
  expiryDate: Date;
  warrantyDuration: number; // in days
}

export const WarrantyProgressBar = ({
  purchaseDate,
  expiryDate,
  warrantyDuration,
}: WarrantyProgressProps) => {
  const [progress, setProgress] = useState(0);
  const [daysLeft, setDaysLeft] = useState(0);

  useEffect(() => {
    const now = new Date();
    const daysRemaining = differenceInDays(expiryDate, now);
    const totalProgress = ((warrantyDuration - daysRemaining) / warrantyDuration) * 100;
    
    setProgress(Math.min(Math.max(totalProgress, 0), 100));
    setDaysLeft(Math.max(daysRemaining, 0));
  }, [expiryDate, warrantyDuration]);

  const getProgressStyle = () => {
    if (progress <= 33) {
      // First third - solid green to green-yellow gradient
      return 'bg-gradient-to-r from-green-500 via-green-400 to-green-300';
    } else if (progress <= 66) {
      // Middle third - yellow gradient
      return 'bg-gradient-to-r from-green-400 via-yellow-400 to-yellow-500';
    } else if (progress < 90) {
      // Last third but not expired - yellow to red gradient
      return 'bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500';
    } else {
      // Expired or almost expired - solid red
      return 'bg-red-600';
    }
  };

  const getStatusText = () => {
    if (progress <= 33) {
      return 'Warranty Active';
    } else if (progress <= 66) {
      return 'Warranty Half Used';
    } else if (progress < 90) {
      return 'Expiring Soon';
    } else {
      return 'Expired';
    }
  };

  const getStatusColor = () => {
    if (progress <= 33) {
      return 'text-green-600 dark:text-green-400';
    } else if (progress <= 66) {
      return 'text-yellow-600 dark:text-yellow-400';
    } else if (progress < 90) {
      return 'text-orange-600 dark:text-orange-400';
    } else {
      return 'text-red-600 dark:text-red-400';
    }
  };

  return (
    <div className="space-y-2">
      <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`h-full rounded-full ${getProgressStyle()}`}
          style={{
            boxShadow: '0 0 8px rgba(0, 0, 0, 0.1)',
          }}
        />
      </div>
      <div className="flex justify-between text-xs">
        <div className="space-x-2">
          <span className={`font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </span>
          <span className="text-gray-500 dark:text-gray-400">
            • {daysLeft} days left
          </span>
        </div>
        <span className="text-gray-500 dark:text-gray-400">
          {Math.round(progress)}% used
        </span>
      </div>
    </div>
  );
}; 