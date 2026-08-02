"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon } from "@hugeicons/core-free-icons";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Category } from "@/lib/types";

const DEBOUNCE_MS = 400;

export const GearFiltersForm = ({ categories }: { categories: Category[] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearchTerm = searchParams.get("searchTerm") ?? "";
  const [search, setSearch] = useState(urlSearchTerm);
  const [syncedSearchTerm, setSyncedSearchTerm] = useState(urlSearchTerm);
  const isFirstRun = useRef(true);

  if (urlSearchTerm !== syncedSearchTerm) {
    setSyncedSearchTerm(urlSearchTerm);
    setSearch(urlSearchTerm);
  }

  const updateParams = useCallback(
    (updates: Record<string, string | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === undefined || value === "") params.delete(key);
        else params.set(key, value);
      }
      params.set("page", "1");
      router.replace(`${pathname}?${params.toString()}`);
    },
    [searchParams, pathname, router],
  );

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const handle = setTimeout(() => {
      updateParams({ searchTerm: search.trim() || undefined });
    }, DEBOUNCE_MS);
    return () => clearTimeout(handle);
  }, [search, updateParams]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative sm:w-72">
        <HugeiconsIcon
          icon={Search01Icon}
          size={15}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          placeholder="Search by name, brand..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="pl-8"
          aria-label="Search gear"
        />
      </div>

      <Select
        value={searchParams.get("categoryId") ?? "ALL"}
        onValueChange={(value) =>
          updateParams({ categoryId: value === "ALL" ? undefined : value })
        }
      >
        <SelectTrigger className="w-full sm:w-48" aria-label="Filter by category">
          <SelectValue placeholder="All categories" />
        </SelectTrigger>
        <SelectContent className="max-h-64!">
          <SelectItem value="ALL">All categories</SelectItem>
          {categories.map((category) => (
            <SelectItem key={category.id} value={category.id}>
              {category.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={searchParams.get("availability") ?? "ALL"}
        onValueChange={(value) =>
          updateParams({ availability: value === "ALL" ? undefined : value })
        }
      >
        <SelectTrigger className="w-full sm:w-44" aria-label="Filter by availability">
          <SelectValue placeholder="All availability" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">All availability</SelectItem>
          <SelectItem value="true">Available</SelectItem>
          <SelectItem value="false">Unavailable</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
