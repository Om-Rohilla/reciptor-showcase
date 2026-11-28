'use client';

import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8 text-[#FF3B30]" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Page Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-md">
            The claim assistance page you are looking for does not exist. Please return to the dashboard.
          </p>
        </div>
        <Link
          href="/user/dashboard"
          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] text-white font-medium rounded-lg hover:from-[#FF6B5B] hover:to-[#FF8B7B] transition-all duration-200"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
} 