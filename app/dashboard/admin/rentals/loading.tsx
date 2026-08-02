import { Skeleton } from "@/components/ui/skeleton";
import { RentalsTableSkeleton } from "./_components/rentals-table-skeleton";

const AdminRentalsLoading = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-4 w-80" />
      </div>
      <Skeleton className="h-9 w-full sm:w-44" />
      <RentalsTableSkeleton />
    </div>
  );
};

export default AdminRentalsLoading;
