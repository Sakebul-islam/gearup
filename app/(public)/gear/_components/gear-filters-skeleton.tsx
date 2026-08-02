import { Skeleton } from "@/components/ui/skeleton";

export const GearFiltersSkeleton = () => {
  return (
    <aside className="space-y-6">
      <Skeleton className="h-5 w-20" />
      <div className="space-y-3">
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
      <Skeleton className="h-px w-full" />
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-px w-full" />
      <Skeleton className="h-9 w-full" />
    </aside>
  );
};
