import { apiFetch } from "@/lib/api";
import { CACHE_TAGS } from "@/lib/cache-tags";
import type { Category, GearItem } from "@/lib/types";
import { GearFiltersForm } from "./gear-filters-form";

export type ProviderOption = { id: string; name: string };

const getBrandsAndProviders = async (): Promise<{
  brands: string[];
  providers: ProviderOption[];
}> => {
  const result = await apiFetch<GearItem[]>("/api/gear?limit=100&sortBy=createdAt&sortOrder=desc", {
    next: { revalidate: 60, tags: [CACHE_TAGS.gear] },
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
};

export const GearFilters = async () => {
  const [categoriesResult, { brands, providers }] = await Promise.all([
    apiFetch<Category[]>("/api/categories", { next: { revalidate: 300 } }),
    getBrandsAndProviders(),
  ]);
  const categories = categoriesResult.success ? categoriesResult.data : [];

  return <GearFiltersForm categories={categories} brands={brands} providers={providers} />;
};
