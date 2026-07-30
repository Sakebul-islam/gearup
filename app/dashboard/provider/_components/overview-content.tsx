import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Package01Icon,
  InboxIcon,
  Alert02Icon,
  ShoppingCart01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RentalStatusBadge } from "@/components/shared/status-badge";
import { apiFetch } from "@/lib/api";
import { getCurrentUser } from "@/lib/session";
import { formatCurrency, formatDate } from "@/lib/format";
import type { RentalOrder } from "@/lib/types";
import { getProviderGearFromOrders } from "../_lib/gear";

export async function OverviewContent() {
  const [user, gearResult, newRequestsRes, readyForPickupRes, activeRentalsRes, recentRes] =
    await Promise.all([
      getCurrentUser(),
      getProviderGearFromOrders(),
      apiFetch<RentalOrder[]>("/api/provider/orders?status=PLACED&limit=1", { cache: "no-store" }),
      apiFetch<RentalOrder[]>("/api/provider/orders?status=PAID&limit=1", { cache: "no-store" }),
      apiFetch<RentalOrder[]>("/api/provider/orders?status=PICKED_UP&limit=1", {
        cache: "no-store",
      }),
      apiFetch<RentalOrder[]>("/api/provider/orders?limit=5", { cache: "no-store" }),
    ]);

  const totalGear = gearResult.gear.length;
  const newRequests = newRequestsRes.success ? (newRequestsRes.meta?.total ?? 0) : null;
  const readyForPickup = readyForPickupRes.success ? (readyForPickupRes.meta?.total ?? 0) : null;
  const activeRentals = activeRentalsRes.success ? (activeRentalsRes.meta?.total ?? 0) : null;
  const recentOrders = recentRes.success ? recentRes.data : [];

  return (
    <div className="space-y-8">
      {user && (
        <p className="text-sm">
          Welcome back, <span className="font-medium">{user.name}</span>.
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-sm text-muted-foreground">
              Gear Listed
              <HugeiconsIcon icon={Package01Icon} size={18} className="text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{totalGear}</p>
            {gearResult.error ? (
              <p className="mt-1 text-xs text-destructive">{gearResult.error}</p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">Items with order history</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-sm text-muted-foreground">
              New Requests
              <HugeiconsIcon icon={InboxIcon} size={18} className="text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{newRequests ?? "—"}</p>
            <p className="mt-1 text-xs text-muted-foreground">Awaiting your confirmation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-sm text-muted-foreground">
              Needs Attention
              <HugeiconsIcon icon={Alert02Icon} size={18} className="text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{readyForPickup ?? "—"}</p>
            <p className="mt-1 text-xs text-muted-foreground">Paid orders ready for pickup</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-sm text-muted-foreground">
              Active Rentals
              <HugeiconsIcon icon={ShoppingCart01Icon} size={18} className="text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{activeRentals ?? "—"}</p>
            <p className="mt-1 text-xs text-muted-foreground">Currently picked up</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/provider/orders">
                View all
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {!recentRes.success ? (
            <p className="text-sm text-destructive">{recentRes.message}</p>
          ) : recentOrders.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <p className="text-sm text-muted-foreground">No orders yet for your gear.</p>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {recentOrders.map((order) => (
                <li key={order.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-medium">
                      {order.customer?.name ?? "Customer"} · #{order.id.slice(0, 8)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(order.startDate)} – {formatDate(order.endDate)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">{formatCurrency(order.totalAmount)}</span>
                    <RentalStatusBadge status={order.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
