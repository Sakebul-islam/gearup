import { Suspense } from "react";
import { RentalsStatusFilter } from "./_components/rentals-status-filter";
import { RentalsTable } from "./_components/rentals-table";
import { RentalsTableSkeleton } from "./_components/rentals-table-skeleton";

const AdminRentalsPage = ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Rentals</h1>
        <p className="text-sm text-muted-foreground">
          Inspect every rental order placed across the platform.
        </p>
      </div>

      <RentalsStatusFilter />

      <Suspense fallback={<RentalsTableSkeleton />}>
        <RentalsTable searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default AdminRentalsPage;
