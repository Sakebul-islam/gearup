import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Wallet01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { PaymentStatusBadge } from "@/components/shared/status-badge";
import { PaginationControls } from "@/components/shared/pagination-controls";
import { apiFetch } from "@/lib/api";
import type { Payment } from "@/lib/types";
import { formatCurrency, formatDate } from "../../_lib/format";

export const PaymentsList = async ({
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

  const result = await apiFetch<Payment[]>(`/api/payments?${qs.toString()}`, {
    cache: "no-store",
  });

  if (!result.success) {
    return <p className="text-sm text-destructive">{result.message}</p>;
  }

  if (result.data.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
        <HugeiconsIcon icon={Wallet01Icon} size={28} className="text-muted-foreground" />
        <div className="space-y-1">
          <p className="font-medium">No payments yet</p>
          <p className="text-sm text-muted-foreground">
            Payments you make for confirmed orders will show up here.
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
              <TableHead>Transaction</TableHead>
              <TableHead>Order</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Paid On</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {result.data.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell className="font-medium">{payment.transactionId}</TableCell>
                <TableCell className="text-muted-foreground">
                  #{payment.rentalOrderId.slice(0, 8)}
                </TableCell>
                <TableCell>{formatCurrency(payment.amount)}</TableCell>
                <TableCell>
                  <PaymentStatusBadge status={payment.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {payment.paidAt ? formatDate(payment.paidAt) : "—"}
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/dashboard/customer/orders/${payment.rentalOrderId}`}>
                      View order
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
