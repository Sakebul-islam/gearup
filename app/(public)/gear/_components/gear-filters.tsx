import { apiFetch } from "@/lib/api";
import type { Category, GearItem } from "@/lib/types";
import { GearFiltersForm } from "./gear-filters-form";

// The backend has no "distinct brands" endpoint, so brands are derived live
// from the current catalog (capped at the backend's own max page size of
// 100) rather than a hardcoded list — a newly-listed brand shows up here as
// soon as it exists in the first 100 gear items, same way the rest of the
// filter data (categories) is sourced from the real API.
async function getDistinctBrands(): Promise<string[]> {
  const result = await apiFetch<GearItem[]>("/api/gear?limit=100&sortBy=createdAt&sortOrder=desc", {
    next: { revalidate: 60 },
  });
  if (!result.success) return [];

  const brands = new Set(result.data.map((gear) => gear.brand));
  return Array.from(brands).sort((a, b) => a.localeCompare(b));
}

export async function GearFilters() {
  const [categoriesResult, brands] = await Promise.all([
    apiFetch<Category[]>("/api/categories", { next: { revalidate: 300 } }),
    getDistinctBrands(),
  ]);
  const categories = categoriesResult.success ? categoriesResult.data : [];

  return <GearFiltersForm categories={categories} brands={brands} />;
}
