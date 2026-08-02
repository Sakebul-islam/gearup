import { HugeiconsIcon } from "@hugeicons/react";
import { InboxIcon } from "@hugeicons/core-free-icons";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { RentalStatusBadge } from "@/components/shared/status-badge";
import { PaginationControls } from "@/components/shared/pagination-controls";
import { apiFetch } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/format";
import type { RentalOrder, RentalStatus } from "@/lib/types";
import { OrderStatusActions } from "./order-status-actions";

const VALID_STATUSES: readonly string[] = [
  "PLACED",
  "CONFIRMED",
  "PAID",
  "PICKED_UP",
  "RETURNED",
  "CANCELLED",
];

export const OrdersTable = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  const params = await searchParams;
  const status = params.status && VALID_STATUSES.includes(params.status) ? params.status : undefined;
  const page = Number(params.page) > 0 ? Number(params.page) : 1;

  const query = new URLSearchParams({ page: String(page), limit: "10" });
  if (status) query.set("status", status);

  const result = await apiFetch<RentalOrder[]>(`/api/provider/orders?${query.toString()}`, {
    cache: "no-store",
  });

  if (!result.success) {
    return <p className="text-sm text-destructive">{result.message}</p>;
  }

  if (result.data.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
        <HugeiconsIcon icon={InboxIcon} size={28} className="text-muted-foreground" />
        <div className="space-y-1">
          <p className="font-medium">No orders found</p>
          <p className="text-sm text-muted-foreground">
            {status
              ? "No orders match this status yet."
              : "Once customers rent your gear, orders will show up here."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Dates</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {result.data.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">#{order.id.slice(0, 8)}</TableCell>
                <TableCell>
                  <div className="space-y-0.5">
                    <p className="text-sm">{order.customer?.name ?? "—"}</p>
                    <p className="text-xs text-muted-foreground">{order.customer?.email ?? ""}</p>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  <ul className="space-y-0.5">
                    {(order.items ?? []).map((item) => (
                      <li key={item.id} className="text-xs whitespace-nowrap">
                        {item.quantity} × {item.gearItem?.name ?? "Gear item"}
                      </li>
                    ))}
                  </ul>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(order.startDate)} – {formatDate(order.endDate)}
                </TableCell>
                <TableCell>{formatCurrency(order.totalAmount)}</TableCell>
                <TableCell>
                  <RentalStatusBadge status={order.status} />
                </TableCell>
                <TableCell className="text-right">
                  <OrderStatusActions orderId={order.id} status={order.status as RentalStatus} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {result.meta && <PaginationControls meta={result.meta} />}
    </div>
  );
};
