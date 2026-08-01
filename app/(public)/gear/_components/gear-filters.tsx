import { apiFetch } from "@/lib/api";
import type { Category, GearItem } from "@/lib/types";
import { GearFiltersForm } from "./gear-filters-form";

export type ProviderOption = { id: string; name: string };

// The backend has no "distinct brands"/"distinct providers" endpoint, so both
// are derived live from the current catalog (capped at the backend's own max
// page size of 100) rather than a hardcoded list — a newly-listed brand or
// provider shows up here as soon as it exists in the first 100 gear items,
// same way the rest of the filter data (categories) is sourced from the real
// API. One fetch serves both derivations.
async function getBrandsAndProviders(): Promise<{
  brands: string[];
  providers: ProviderOption[];
}> {
  const result = await apiFetch<GearItem[]>("/api/gear?limit=100&sortBy=createdAt&sortOrder=desc", {
    next: { revalidate: 60 },
  });
  if (!result.success) return { brands: [], providers: [] };

  const brands = new Set(result.data.map((gear) => gear.brand));

  const providerById = new Map<string, ProviderOption>();
  for (const gear of result.data) {
    if (gear.provider && !providerById.has(gear.provider.id)) {
      providerById.set(gear.provider.id, { id: gear.provider.id, name: gear.provider.name });
    }
  }

  return {
    brands: Array.from(brands).sort((a, b) => a.localeCompare(b)),
    providers: Array.from(providerById.values()).sort((a, b) => a.name.localeCompare(b.name)),
  };
}

export async function GearFilters() {
  const [categoriesResult, { brands, providers }] = await Promise.all([
    apiFetch<Category[]>("/api/categories", { next: { revalidate: 300 } }),
    getBrandsAndProviders(),
  ]);
  const categories = categoriesResult.success ? categoriesResult.data : [];

  return <GearFiltersForm categories={categories} brands={brands} providers={providers} />;
}
