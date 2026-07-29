import { apiFetch } from "@/lib/api";
import type { Category } from "@/lib/types";
import { GearFiltersForm } from "./gear-filters-form";

export async function GearFilters() {
  const result = await apiFetch<Category[]>("/api/categories", {
    next: { revalidate: 300 },
  });
  const categories = result.success ? result.data : [];

  return <GearFiltersForm categories={categories} />;
}
