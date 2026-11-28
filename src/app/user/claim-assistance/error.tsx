'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ClaimAssistanceError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8 text-[#FF3B30]" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Unable to Load Claim Assistant
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-md">
            We encountered an error while loading the claim assistant. Please try again or contact support if the problem persists.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={reset}
          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] text-white font-medium rounded-lg hover:from-[#FF6B5B] hover:to-[#FF8B7B] transition-all duration-200"
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          Try Again
        </motion.button>
      </motion.div>
    </div>
  );
} 