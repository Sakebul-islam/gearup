import { Skeleton } from "@/components/ui/skeleton";
import { UsersTableSkeleton } from "./_components/users-table-skeleton";

const AdminUsersLoading = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-4 w-72" />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Skeleton className="h-9 w-full sm:w-72" />
        <Skeleton className="h-9 w-full sm:w-40" />
        <Skeleton className="h-9 w-full sm:w-40" />
      </div>
      <UsersTableSkeleton />
    </div>
  );
};

export default AdminUsersLoading;
