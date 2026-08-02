import { Skeleton } from "@/components/ui/skeleton";

export const GearFiltersSkeleton = () => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <Skeleton className="h-9 w-full sm:w-72" />
      <Skeleton className="h-9 w-full sm:w-48" />
      <Skeleton className="h-9 w-full sm:w-44" />
    </div>
  );
};
