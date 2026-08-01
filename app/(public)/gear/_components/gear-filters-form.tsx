"use client";

import { useState, type FormEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, FilterIcon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Category } from "@/lib/types";
import type { ProviderOption } from "./gear-filters";

type GearFiltersFormProps = {
  categories: Category[];
  brands: string[];
  providers: ProviderOption[];
};

const SORT_OPTIONS = [
  { value: "createdAt-desc", label: "Newest first" },
  { value: "createdAt-asc", label: "Oldest first" },
  { value: "pricePerDay-asc", label: "Price: Low to High" },
  { value: "pricePerDay-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
] as const;

export function GearFiltersForm({ categories, brands, providers }: GearFiltersFormProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(() => searchParams.get("searchTerm") ?? "");
  const [minPrice, setMinPrice] = useState(() => searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(() => searchParams.get("maxPrice") ?? "");

  // Keep local text-field state synced whenever the URL changes from elsewhere
  // (e.g. "Clear filters", browser back/forward navigation). Adjusting state
  // during render (rather than in an effect) avoids an extra render pass —
  // this is React's recommended pattern for "resetting state when a prop
  // changes": https://react.dev/learn/you-might-not-need-an-effect
  const searchParamsKey = searchParams.toString();
  const [syncedKey, setSyncedKey] = useState(searchParamsKey);
  if (syncedKey !== searchParamsKey) {
    setSyncedKey(searchParamsKey);
    setSearchTerm(searchParams.get("searchTerm") ?? "");
    setMinPrice(searchParams.get("minPrice") ?? "");
    setMaxPrice(searchParams.get("maxPrice") ?? "");
  }

  const navigate = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === undefined || value === "") params.delete(key);
      else params.set(key, value);
    }
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate({
      searchTerm: searchTerm.trim() || undefined,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
    });
  };

  const categoryId = searchParams.get("categoryId") ?? "all";
  const brandValue = searchParams.get("brand") ?? "all";
  const providerValue = searchParams.get("providerId") ?? "all";
  const availabilityOnly = searchParams.get("availability") === "true";
  const currentSort = `${searchParams.get("sortBy") ?? "createdAt"}-${searchParams.get("sortOrder") ?? "desc"}`;

  const hasActiveFilters =
    Array.from(searchParams.keys()).filter((key) => key !== "page" && key !== "limit").length > 0;

  return (
    <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-1.5 font-medium">
          <HugeiconsIcon icon={FilterIcon} size={16} />
          Filters
        </h2>
        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => router.push(pathname)}
            className="text-muted-foreground"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={14} />
            Clear all
          </Button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <Label htmlFor="searchTerm">Search</Label>
          <div className="relative">
            <Input
              id="searchTerm"
              name="searchTerm"
              placeholder="Search gear, brand..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="pl-8"
            />
            <HugeiconsIcon
              icon={Search01Icon}
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>

        <div className="space-y-1">
          <Label>Price per day ($)</Label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={0}
              inputMode="decimal"
              placeholder="Min"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              aria-label="Minimum price"
            />
            <span className="text-muted-foreground">–</span>
            <Input
              type="number"
              min={0}
              inputMode="decimal"
              placeholder="Max"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              aria-label="Maximum price"
            />
          </div>
        </div>

        <Button type="submit" size="sm" className="w-full">
          Apply
        </Button>
      </form>

      <Separator />

      <div className="space-y-1.5">
        <Label htmlFor="categoryId">Category</Label>
        <Select
          value={categoryId}
          onValueChange={(value) => navigate({ categoryId: value === "all" ? undefined : value })}
        >
          <SelectTrigger id="categoryId" className="w-full">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent className="max-h-64!">
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
                {category._count ? ` (${category._count.gearItems})` : ""}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="brand">Brand</Label>
        <Select
          value={brandValue}
          onValueChange={(value) => navigate({ brand: value === "all" ? undefined : value })}
        >
          <SelectTrigger id="brand" className="w-full">
            <SelectValue placeholder="All brands" />
          </SelectTrigger>
          <SelectContent className="max-h-64!">
            <SelectItem value="all">All brands</SelectItem>
            {brands.map((brand) => (
              <SelectItem key={brand} value={brand}>
                {brand}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="providerId">Provider</Label>
        <Select
          value={providerValue}
          onValueChange={(value) => navigate({ providerId: value === "all" ? undefined : value })}
        >
          <SelectTrigger id="providerId" className="w-full">
            <SelectValue placeholder="All providers" />
          </SelectTrigger>
          <SelectContent className="max-h-64!">
            <SelectItem value="all">All providers</SelectItem>
            {providers.map((provider) => (
              <SelectItem key={provider.id} value={provider.id}>
                {provider.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <label className="flex items-center gap-2 text-sm font-medium">
        <Checkbox
          checked={availabilityOnly}
          onCheckedChange={(checked) =>
            navigate({ availability: checked === true ? "true" : undefined })
          }
        />
        Available now only
      </label>

      <Separator />

      <div className="space-y-1.5">
        <Label htmlFor="sort">Sort by</Label>
        <Select
          value={currentSort}
          onValueChange={(value) => {
            const [sortBy, sortOrder] = value.split("-");
            navigate({ sortBy, sortOrder });
          }}
        >
          <SelectTrigger id="sort" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </aside>
  );
}
