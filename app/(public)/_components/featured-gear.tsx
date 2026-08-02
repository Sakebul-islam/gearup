import { apiFetch } from "@/lib/api";
import { CACHE_TAGS } from "@/lib/cache-tags";
import type { GearItem } from "@/lib/types";
import { GearCard } from "@/app/(public)/gear/_components/gear-card";

export const FeaturedGear = async () => {
  const result = await apiFetch<GearItem[]>(
    "/api/gear?limit=6&sortBy=createdAt&sortOrder=desc",
    { next: { revalidate: 60, tags: [CACHE_TAGS.gear] } },
  );

  if (!result.success) {
    return (
      <p className="text-center text-sm text-destructive">{result.message}</p>
    );
  }

  if (result.data.length === 0) {
    return (
      <p className="text-center text-sm text-muted-foreground">
        No gear has been listed yet — check back soon.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {result.data.map((gear) => (
        <GearCard key={gear.id} gear={gear} />
      ))}
    </div>
  );
};
