"use client";

import { useEffect, useRef, useState } from "react";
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
import type { Role, UserStatus } from "@/lib/types";

const ROLE_OPTIONS: Role[] = ["ADMIN", "PROVIDER", "CUSTOMER"];
const STATUS_OPTIONS: UserStatus[] = ["ACTIVE", "SUSPENDED"];
const DEBOUNCE_MS = 400;

export function UsersFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearchTerm = searchParams.get("searchTerm") ?? "";
  const [search, setSearch] = useState(urlSearchTerm);
  const [syncedSearchTerm, setSyncedSearchTerm] = useState(urlSearchTerm);
  const isFirstRun = useRef(true);

  // Keep the local text field synced when the URL changes from elsewhere
  // (browser back/forward, clearing filters, etc). Adjusting state during
  // render — rather than in an effect — avoids an extra render pass; see
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  if (urlSearchTerm !== syncedSearchTerm) {
    setSyncedSearchTerm(urlSearchTerm);
    setSearch(urlSearchTerm);
  }

  const updateParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === undefined || value === "") params.delete(key);
      else params.set(key, value);
    }
    params.set("page", "1");
    router.replace(`${pathname}?${params.toString()}`);
  };

  // Debounce the free-text search so we don't push a URL update on every
  // keystroke.
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const handle = setTimeout(() => {
      updateParams({ searchTerm: search.trim() || undefined });
    }, DEBOUNCE_MS);
    return () => clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative sm:w-72">
        <HugeiconsIcon
          icon={Search01Icon}
          size={15}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          placeholder="Search by name or email"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="pl-8"
          aria-label="Search users"
        />
      </div>

      <Select
        value={searchParams.get("role") ?? "ALL"}
        onValueChange={(value) => updateParams({ role: value === "ALL" ? undefined : value })}
      >
        <SelectTrigger className="w-full sm:w-40" aria-label="Filter by role">
          <SelectValue placeholder="All roles" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">All roles</SelectItem>
          {ROLE_OPTIONS.map((role) => (
            <SelectItem key={role} value={role}>
              {role.charAt(0) + role.slice(1).toLowerCase()}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={searchParams.get("status") ?? "ALL"}
        onValueChange={(value) => updateParams({ status: value === "ALL" ? undefined : value })}
      >
        <SelectTrigger className="w-full sm:w-40" aria-label="Filter by status">
          <SelectValue placeholder="All statuses" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">All statuses</SelectItem>
          {STATUS_OPTIONS.map((status) => (
            <SelectItem key={status} value={status}>
              {status.charAt(0) + status.slice(1).toLowerCase()}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
