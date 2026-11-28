'use client';

export function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 animate-pulse" style={{ marginLeft: '180px' }}>
      <div className="p-6 max-w-[1400px] mx-auto space-y-6">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between">
          <div className="flex-1 max-w-xl">
            <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-32 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
            <div className="h-10 w-10 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
            <div className="h-10 w-10 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
          </div>
        </div>

        {/* Welcome Header Skeleton */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-8 w-64 bg-gray-200 dark:bg-gray-800 rounded"></div>
            <div className="h-4 w-48 bg-gray-200 dark:bg-gray-800 rounded"></div>
          </div>
          <div className="h-12 w-40 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
        </div>

        {/* Stats Grid Skeleton */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
                  <div className="h-6 w-6 bg-gray-200 dark:bg-gray-800 rounded"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded"></div>
                  <div className="h-8 w-32 bg-gray-200 dark:bg-gray-800 rounded"></div>
                  <div className="h-3 w-28 bg-gray-200 dark:bg-gray-800 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-28 bg-gray-200 dark:bg-gray-800 rounded"></div>
                  <div className="h-3 w-36 bg-gray-200 dark:bg-gray-800 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart Section Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
            <div className="space-y-4">
              <div className="h-6 w-40 bg-gray-200 dark:bg-gray-800 rounded"></div>
              <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-lg"></div>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
            <div className="space-y-4">
              <div className="h-6 w-32 bg-gray-200 dark:bg-gray-800 rounded"></div>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded"></div>
                    <div className="h-4 w-12 bg-gray-200 dark:bg-gray-800 rounded"></div>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2].map((section) => (
            <div key={section} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="h-6 w-40 bg-gray-200 dark:bg-gray-800 rounded"></div>
              </div>
              <div className="p-4 space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center gap-4 p-3">
                    <div className="h-12 w-12 bg-gray-200 dark:bg-gray-800 rounded-xl"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-32 bg-gray-200 dark:bg-gray-800 rounded"></div>
                      <div className="h-3 w-24 bg-gray-200 dark:bg-gray-800 rounded"></div>
                    </div>
                    <div className="h-4 w-16 bg-gray-200 dark:bg-gray-800 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

