import { HugeiconsIcon } from "@hugeicons/react";
import { PackageIcon } from "@hugeicons/core-free-icons";
import { apiFetch } from "@/lib/api";
import { CACHE_TAGS } from "@/lib/cache-tags";
import type { GearItem } from "@/lib/types";
import { PaginationControls } from "@/components/shared/pagination-controls";
import { GearCard } from "./gear-card";

const DEFAULT_LIMIT = 9;

export const GearGrid = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  const params = await searchParams;

  const qsEntries = Object.entries({
    searchTerm: params.searchTerm,
    categoryId: params.categoryId,
    providerId: params.providerId,
    brand: params.brand,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice,
    availability: params.availability,
    page: params.page ?? "1",
    limit: params.limit ?? String(DEFAULT_LIMIT),
    sortBy: params.sortBy,
    sortOrder: params.sortOrder,
  }).filter(([, value]) => value !== undefined && value !== "") as [string, string][];

  const qs = new URLSearchParams(qsEntries).toString();

  const result = await apiFetch<GearItem[]>(`/api/gear?${qs}`, {
    next: { revalidate: 60, tags: [CACHE_TAGS.gear] },
  });

  if (!result.success) {
    return (
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
        {result.message}
      </div>
    );
  }

  if (result.data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <HugeiconsIcon icon={PackageIcon} size={22} />
        </div>
        <div>
          <p className="font-medium">No gear matches your filters</p>
          <p className="text-sm text-muted-foreground">
            Try adjusting or clearing your search filters.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {result.data.map((gear) => (
          <GearCard key={gear.id} gear={gear} />
        ))}
      </div>
      {result.meta && <PaginationControls meta={result.meta} />}
    </div>
  );
};
