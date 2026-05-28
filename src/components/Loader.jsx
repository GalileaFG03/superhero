// Skeleton card loader and spinner
export const SkeletonCard = () => (
  <div className="bg-card rounded-2xl overflow-hidden border border-theme">
    <div className="skeleton w-full h-56" />
    <div className="p-4 space-y-2">
      <div className="skeleton h-5 w-3/4 rounded" />
      <div className="skeleton h-4 w-1/2 rounded" />
      <div className="skeleton h-4 w-2/3 rounded" />
    </div>
  </div>
);

export const SkeletonGrid = ({ count = 20 }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export const Spinner = ({ size = 'md' }) => {
  const sizes = { sm: 'w-5 h-5', md: 'w-10 h-10', lg: 'w-16 h-16' };
  return (
    <div className="flex items-center justify-center py-12">
      <div
        className={`${sizes[size]} border-4 border-theme border-t-accent rounded-full animate-spin`}
        role="status"
        aria-label="Loading"
      />
    </div>
  );
};

export default Spinner;
