import { Suspense } from "react";
import { GearTable } from "./_components/gear-table";
import { GearTableSkeleton } from "./_components/gear-table-skeleton";

const AdminGearPage = ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Gear</h1>
        <p className="text-sm text-muted-foreground">
          All gear listed on the platform, across every provider.
        </p>
      </div>

      <Suspense fallback={<GearTableSkeleton />}>
        <GearTable searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default AdminGearPage;
