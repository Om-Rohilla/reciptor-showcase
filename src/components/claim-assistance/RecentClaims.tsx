'use client';

import { format } from 'date-fns';
import { motion } from 'framer-motion';
import type { RecentClaims as RecentClaimsProps } from '@/types/claims';

export const RecentClaims = ({ claims, onClaimClick }: RecentClaimsProps) => {
  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'in_progress':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300';
      case 'approved':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
      case 'rejected':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        Recent Claims
      </h2>

      {claims.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8 text-gray-500 dark:text-gray-400"
        >
          No recent claims found
        </motion.div>
      ) : (
        <div className="space-y-4">
          {claims.map((claim) => (
            <motion.div
              key={claim.id}
              whileHover={{ scale: 1.01 }}
              onClick={() => onClaimClick(claim.id)}
              className="border dark:border-gray-700 rounded-lg p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    {claim.productName}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {claim.description}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    Submitted {format(claim.dateSubmitted, 'MMM d, yyyy')}
                  </p>
                </div>
                <span
                  className={`
                    px-2 py-1 text-xs font-medium rounded-full
                    ${getStatusStyles(claim.status)}
                  `}
                >
                  {claim.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>

              {claim.updates && claim.updates.length > 0 && (
                <div className="mt-3 pt-3 border-t dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Latest update: {claim.updates[0].message}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}; 