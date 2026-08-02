import { GearFiltersSkeleton } from "./_components/gear-filters-skeleton";
import { GearGridSkeleton } from "./_components/gear-grid-skeleton";

const GearLoading = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2">
        <div className="h-8 w-56 animate-pulse rounded-md bg-muted" />
        <div className="h-4 w-80 animate-pulse rounded-md bg-muted" />
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        <GearFiltersSkeleton />
        <GearGridSkeleton />
      </div>
    </div>
  );
};

export default GearLoading;
