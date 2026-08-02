import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ShoppingCart01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { RentalStatusBadge } from "@/components/shared/status-badge";
import { PaginationControls } from "@/components/shared/pagination-controls";
import { apiFetch } from "@/lib/api";
import type { RentalOrder } from "@/lib/types";
import { formatCurrency, formatDate } from "../../_lib/format";

export const OrdersList = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  const params = await searchParams;
  const qs = new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined)) as Record<
      string,
      string
    >,
  );
  if (!qs.has("limit")) qs.set("limit", "10");

  const result = await apiFetch<RentalOrder[]>(`/api/rentals?${qs.toString()}`, {
    cache: "no-store",
  });

  if (!result.success) {
    return <p className="text-sm text-destructive">{result.message}</p>;
  }

  if (result.data.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
        <HugeiconsIcon icon={ShoppingCart01Icon} size={28} className="text-muted-foreground" />
        <div className="space-y-1">
          <p className="font-medium">No orders found</p>
          <p className="text-sm text-muted-foreground">
            {params.status
              ? "You don't have any orders with this status."
              : "You haven't placed any rental orders yet."}
          </p>
        </div>
        <Button asChild size="sm">
          <Link href="/gear">Browse gear</Link>
        </Button>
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
              <TableHead>Dates</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {result.data.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">#{order.id.slice(0, 8)}</TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(order.startDate)} – {formatDate(order.endDate)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {order.items?.length ?? 0} item{order.items?.length === 1 ? "" : "s"}
                </TableCell>
                <TableCell>{formatCurrency(order.totalAmount)}</TableCell>
                <TableCell>
                  <RentalStatusBadge status={order.status} />
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/dashboard/customer/orders/${order.id}`}>
                      View
                      <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                    </Link>
                  </Button>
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
