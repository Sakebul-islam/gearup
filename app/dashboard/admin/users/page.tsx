import { Suspense } from "react";
import { UsersFilters } from "./_components/users-filters";
import { UsersTable } from "./_components/users-table";
import { UsersTableSkeleton } from "./_components/users-table-skeleton";

const AdminUsersPage = ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Users</h1>
        <p className="text-sm text-muted-foreground">
          Search, filter, and manage every account on the platform.
        </p>
      </div>

      <UsersFilters />

      <Suspense fallback={<UsersTableSkeleton />}>
        <UsersTable searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default AdminUsersPage;
