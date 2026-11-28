'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to the console
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-5 bg-white">
      <div className="text-center max-w-lg">
        <h1 className="text-4xl font-mono mb-4 text-[#FF3B30]">Something went wrong!</h1>
        <p className="text-lg mb-6 text-gray-700">
          We've encountered an error in the application.
        </p>
        <div className="bg-gray-100 p-4 rounded-lg mb-6 text-left overflow-auto">
          <p className="font-mono text-sm">{error.message}</p>
          {error.stack && (
            <details className="mt-2">
              <summary className="cursor-pointer text-gray-500 text-sm">View error details</summary>
              <pre className="mt-2 text-xs whitespace-pre-wrap">{error.stack}</pre>
            </details>
          )}
        </div>
        <button
          onClick={reset}
          className="bg-[#FF3B30] hover:bg-[#FF3B30]/90 text-white px-5 py-2.5 rounded-lg font-mono shadow-md"
        >
          Try again
        </button>
      </div>
    </div>
  );
} 