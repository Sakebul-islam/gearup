import { HugeiconsIcon } from "@hugeicons/react";
import { AlertCircleIcon, ShoppingCart01Icon } from "@hugeicons/core-free-icons";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PaginationControls } from "@/components/shared/pagination-controls";
import { RentalStatusBadge, PaymentStatusBadge } from "@/components/shared/status-badge";
import { apiFetch } from "@/lib/api";
import type { RentalOrder } from "@/lib/types";
import { formatCurrency, formatDate, truncateId } from "../../_lib/format";

const PAGE_SIZE = 10;

export const RentalsTable = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  const params = await searchParams;
  const page = Number(params.page) > 0 ? Number(params.page) : 1;

  const query = new URLSearchParams();
  query.set("page", String(page));
  query.set("limit", String(PAGE_SIZE));
  if (params.status) query.set("status", params.status);

  const result = await apiFetch<RentalOrder[]>(`/api/admin/rentals?${query.toString()}`, {
    cache: "no-store",
  });

  if (!result.success) {
    return (
      <Alert variant="destructive">
        <HugeiconsIcon icon={AlertCircleIcon} />
        <AlertTitle>Couldn&apos;t load rentals</AlertTitle>
        <AlertDescription>{result.message}</AlertDescription>
      </Alert>
    );
  }

  const rentals = result.data;

  if (rentals.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
        <HugeiconsIcon icon={ShoppingCart01Icon} size={28} className="text-muted-foreground" />
        <div className="space-y-1">
          <p className="font-medium">No rentals found</p>
          <p className="text-sm text-muted-foreground">
            {params.status
              ? "No rental orders currently have this status."
              : "No rental orders have been placed yet."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Provider</TableHead>
              <TableHead>Dates</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rentals.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-mono text-xs" title={order.id}>
                  {truncateId(order.id)}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm">{order.customer?.name ?? "—"}</span>
                    <span className="text-xs text-muted-foreground">{order.customer?.email ?? ""}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm">{order.provider?.name ?? "—"}</span>
                    <span className="text-xs text-muted-foreground">{order.provider?.email ?? ""}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(order.startDate)} – {formatDate(order.endDate)}
                </TableCell>
                <TableCell>{formatCurrency(order.totalAmount)}</TableCell>
                <TableCell>
                  <RentalStatusBadge status={order.status} />
                </TableCell>
                <TableCell>
                  {order.payment ? (
                    <PaymentStatusBadge status={order.payment.status} />
                  ) : (
                    <span className="text-xs text-muted-foreground">No payment</span>
                  )}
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
