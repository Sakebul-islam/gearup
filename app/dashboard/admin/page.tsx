import { HugeiconsIcon } from "@hugeicons/react";
import { AlertCircleIcon } from "@hugeicons/core-free-icons";
import {
  UserGroupIcon,
  Store01Icon,
  UserIcon,
  UserBlock01Icon,
  Package01Icon,
  ShoppingCart01Icon,
  Clock01Icon,
} from "@hugeicons/core-free-icons";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { apiFetch } from "@/lib/api";
import type { ApiResponse } from "@/lib/types";
import { StatCard } from "./_components/stat-card";

const countOf = (result: ApiResponse<unknown>): number | null => {
  return result.success ? (result.meta?.total ?? 0) : null;
};

const AdminOverviewPage = async () => {
  const [
    totalUsers,
    providers,
    customers,
    suspended,
    totalGear,
    totalRentals,
    pendingRentals,
  ] = await Promise.all([
    apiFetch("/api/admin/users?limit=1", { cache: "no-store" }),
    apiFetch("/api/admin/users?limit=1&role=PROVIDER", { cache: "no-store" }),
    apiFetch("/api/admin/users?limit=1&role=CUSTOMER", { cache: "no-store" }),
    apiFetch("/api/admin/users?limit=1&status=SUSPENDED", { cache: "no-store" }),
    apiFetch("/api/admin/gear?limit=1", { cache: "no-store" }),
    apiFetch("/api/admin/rentals?limit=1", { cache: "no-store" }),
    apiFetch("/api/admin/rentals?limit=1&status=PLACED", { cache: "no-store" }),
  ]);

  const counts = {
    totalUsers: countOf(totalUsers),
    providers: countOf(providers),
    customers: countOf(customers),
    suspended: countOf(suspended),
    totalGear: countOf(totalGear),
    totalRentals: countOf(totalRentals),
    pendingRentals: countOf(pendingRentals),
  };

  const hasFailure = Object.values(counts).some((value) => value === null);
  const display = (value: number | null) => (value === null ? "—" : value.toLocaleString());

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Platform Overview</h1>
        <p className="text-sm text-muted-foreground">
          A snapshot of GearUp&apos;s users, gear, and rental activity.
        </p>
      </div>

      {hasFailure && (
        <Alert variant="destructive">
          <HugeiconsIcon icon={AlertCircleIcon} />
          <AlertTitle>Some stats couldn&apos;t be loaded</AlertTitle>
          <AlertDescription>
            One or more platform metrics failed to load from the server. Showing partial data where
            available — try refreshing the page.
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Users</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Users" value={display(counts.totalUsers)} icon={UserGroupIcon} />
          <StatCard label="Providers" value={display(counts.providers)} icon={Store01Icon} />
          <StatCard label="Customers" value={display(counts.customers)} icon={UserIcon} />
          <StatCard
            label="Suspended Users"
            value={display(counts.suspended)}
            icon={UserBlock01Icon}
            iconClassName="bg-red-500/10 text-red-600 dark:text-red-400"
          />
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Marketplace</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Gear Listed" value={display(counts.totalGear)} icon={Package01Icon} />
          <StatCard label="Total Rentals" value={display(counts.totalRentals)} icon={ShoppingCart01Icon} />
          <StatCard
            label="Pending Rentals"
            value={display(counts.pendingRentals)}
            icon={Clock01Icon}
            iconClassName="bg-amber-500/10 text-amber-600 dark:text-amber-400"
            hint="Awaiting provider confirmation"
          />
        </div>
      </div>
    </div>
  );
};

export default AdminOverviewPage;
