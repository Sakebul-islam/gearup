import { Suspense } from "react";
import type { Metadata } from "next";
import { GearFilters } from "./_components/gear-filters";
import { GearFiltersSkeleton } from "./_components/gear-filters-skeleton";
import { GearGrid } from "./_components/gear-grid";
import { GearGridSkeleton } from "./_components/gear-grid-skeleton";

export const metadata: Metadata = {
  title: "Browse Gear — GearUp",
  description: "Search and filter sports & outdoor gear available to rent right now.",
};

const GearPage = ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Browse Gear</h1>
        <p className="text-sm text-muted-foreground">
          Find the right sports & outdoor equipment for your next adventure.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        <Suspense fallback={<GearFiltersSkeleton />}>
          <GearFilters />
        </Suspense>

        <Suspense fallback={<GearGridSkeleton />}>
          <GearGrid searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
};

export default GearPage;
