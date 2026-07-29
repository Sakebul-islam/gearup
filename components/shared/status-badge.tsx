import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PaymentStatus, RentalStatus } from "@/lib/types";

// Colors match the assignment spec's UI badge callouts exactly.
const RENTAL_STATUS_STYLES: Record<RentalStatus, string> = {
  PLACED: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400",
  CONFIRMED: "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-400",
  PAID: "bg-purple-100 text-purple-800 dark:bg-purple-500/15 dark:text-purple-400",
  PICKED_UP: "bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-400",
  RETURNED: "bg-muted text-muted-foreground",
  CANCELLED: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-400",
};

const PAYMENT_STATUS_STYLES: Record<PaymentStatus, string> = {
  PENDING: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400",
  PAID: "bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-400",
  FAILED: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-400",
  CANCELLED: "bg-muted text-muted-foreground",
};

const RENTAL_STATUS_LABEL: Record<RentalStatus, string> = {
  PLACED: "Placed",
  CONFIRMED: "Confirmed",
  PAID: "Paid",
  PICKED_UP: "Picked Up",
  RETURNED: "Returned",
  CANCELLED: "Cancelled",
};

const PAYMENT_STATUS_LABEL: Record<PaymentStatus, string> = {
  PENDING: "Pending",
  PAID: "Paid",
  FAILED: "Failed",
  CANCELLED: "Cancelled",
};

export function RentalStatusBadge({ status, className }: { status: RentalStatus; className?: string }) {
  return (
    <Badge className={cn(RENTAL_STATUS_STYLES[status], className)}>
      {RENTAL_STATUS_LABEL[status]}
    </Badge>
  );
}

export function PaymentStatusBadge({ status, className }: { status: PaymentStatus; className?: string }) {
  return (
    <Badge className={cn(PAYMENT_STATUS_STYLES[status], className)}>
      {PAYMENT_STATUS_LABEL[status]}
    </Badge>
  );
}
