export function SkeletonLoader() {
  return (
    <div className="max-w-content mx-auto px-6 py-8 animate-pulse">
      <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded mb-4" />
      <div className="h-10 w-3/4 bg-gray-200 dark:bg-gray-800 rounded mb-2" />
      <div className="h-6 w-1/2 bg-gray-200 dark:bg-gray-800 rounded mb-8" />
      <div className="space-y-4">
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-5/6" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-4/6" />
      </div>
      <div className="mt-8 h-32 bg-gray-200 dark:bg-gray-800 rounded-xl" />
      <div className="mt-6 space-y-4">
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-5/6" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/6" />
      </div>
    </div>
  )
}
