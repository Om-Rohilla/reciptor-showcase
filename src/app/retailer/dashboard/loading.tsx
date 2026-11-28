export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Welcome Header Skeleton */}
      <div className="flex items-center justify-between">
        <div>
          <div className="h-9 w-64 bg-gray-200 dark:bg-gray-800 rounded"></div>
          <div className="h-5 w-48 bg-gray-200 dark:bg-gray-800 rounded mt-2"></div>
        </div>
        <div className="h-11 w-40 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
      </div>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
              <div className="h-5 w-5 bg-gray-200 dark:bg-gray-800 rounded"></div>
            </div>
            <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded mb-3"></div>
            <div className="h-8 w-32 bg-gray-200 dark:bg-gray-800 rounded mb-2"></div>
            <div className="h-4 w-20 bg-gray-200 dark:bg-gray-800 rounded"></div>
          </div>
        ))}
      </div>

      {/* Quick Actions Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 bg-gray-200 dark:bg-gray-800 rounded-lg"></div>
              <div className="flex-1">
                <div className="h-5 w-24 bg-gray-200 dark:bg-gray-800 rounded mb-2"></div>
                <div className="h-4 w-32 bg-gray-200 dark:bg-gray-800 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Chart Skeleton */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="h-6 w-40 bg-gray-200 dark:bg-gray-800 rounded mb-6"></div>
        <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded"></div>
      </div>

      {/* Recent Receipts & Warranty Claims Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="h-6 w-32 bg-gray-200 dark:bg-gray-800 rounded mb-6"></div>
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, j) => (
                <div key={j} className="flex items-center gap-4 p-3">
                  <div className="h-10 w-10 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 w-32 bg-gray-200 dark:bg-gray-800 rounded mb-2"></div>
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
  );
}
