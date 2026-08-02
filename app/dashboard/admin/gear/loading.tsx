import { Skeleton } from "@/components/ui/skeleton";
import { GearTableSkeleton } from "./_components/gear-table-skeleton";

const AdminGearLoading = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-4 w-80" />
      </div>
      <GearTableSkeleton />
    </div>
  );
};

export default AdminGearLoading;
