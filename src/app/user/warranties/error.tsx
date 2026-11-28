'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function WarrantiesError({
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
      <div className="text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8 text-[#FF3B30]" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Unable to Load Warranties
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-md">
            We encountered an error while loading your warranty information. Please try again or contact support if the problem persists.
          </p>
        </div>
        <button
          onClick={reset}
          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] text-white font-medium rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          Try Again
        </button>
      </div>
    </div>
  );
} 