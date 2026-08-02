import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ShoppingCart01Icon,
  Clock01Icon,
  Wallet01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RentalStatusBadge } from "@/components/shared/status-badge";
import { apiFetch } from "@/lib/api";
import { getCurrentUser } from "@/lib/session";
import type { Payment, RentalOrder } from "@/lib/types";
import { formatCurrency, formatDate } from "../_lib/format";

export const OverviewContent = async () => {
  const [user, totalRes, returnedRes, cancelledRes, recentRes, paidPaymentsRes] = await Promise.all([
    getCurrentUser(),
    apiFetch<RentalOrder[]>("/api/rentals?limit=1", { cache: "no-store" }),
    apiFetch<RentalOrder[]>("/api/rentals?status=RETURNED&limit=1", { cache: "no-store" }),
    apiFetch<RentalOrder[]>("/api/rentals?status=CANCELLED&limit=1", { cache: "no-store" }),
    apiFetch<RentalOrder[]>("/api/rentals?limit=5", { cache: "no-store" }),
    apiFetch<Payment[]>("/api/payments?status=PAID&limit=100", { cache: "no-store" }),
  ]);

  const totalOrders = totalRes.success ? (totalRes.meta?.total ?? totalRes.data.length) : null;
  const returnedCount = returnedRes.success ? (returnedRes.meta?.total ?? 0) : 0;
  const cancelledCount = cancelledRes.success ? (cancelledRes.meta?.total ?? 0) : 0;
  const activeOrders =
    totalOrders !== null ? Math.max(totalOrders - returnedCount - cancelledCount, 0) : null;
  const totalSpent = paidPaymentsRes.success
    ? paidPaymentsRes.data.reduce((sum, payment) => sum + Number(payment.amount), 0)
    : null;
  const recentOrders = recentRes.success ? recentRes.data : [];

  return (
    <div className="space-y-8">
      {user && (
        <p className="text-sm">
          Welcome back, <span className="font-medium">{user.name}</span>.
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-sm text-muted-foreground">
              Total Orders
              <HugeiconsIcon icon={ShoppingCart01Icon} size={18} className="text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{totalOrders ?? "—"}</p>
            {totalOrders === null && (
              <p className="mt-1 text-xs text-destructive">{totalRes.success ? "" : totalRes.message}</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-sm text-muted-foreground">
              Active Orders
              <HugeiconsIcon icon={Clock01Icon} size={18} className="text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{activeOrders ?? "—"}</p>
            <p className="mt-1 text-xs text-muted-foreground">Placed, confirmed, paid, or picked up</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-sm text-muted-foreground">
              Total Spent
              <HugeiconsIcon icon={Wallet01Icon} size={18} className="text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">
              {totalSpent === null ? "—" : formatCurrency(totalSpent)}
            </p>
            {totalSpent === null && (
              <p className="mt-1 text-xs text-destructive">
                {paidPaymentsRes.success ? "" : paidPaymentsRes.message}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/customer/orders">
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
              <p className="text-sm text-muted-foreground">You haven&apos;t placed any orders yet.</p>
              <Button asChild size="sm">
                <Link href="/gear">Browse gear</Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {recentOrders.map((order) => (
                <li key={order.id}>
                  <Link
                    href={`/dashboard/customer/orders/${order.id}`}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 transition-colors hover:opacity-80"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="truncate text-sm font-medium">
                        Order #{order.id.slice(0, 8)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(order.startDate)} – {formatDate(order.endDate)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">{formatCurrency(order.totalAmount)}</span>
                      <RentalStatusBadge status={order.status} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
