import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import {
  Package01Icon,
  Calendar03Icon,
  CreditCardIcon,
  InformationCircleIcon,
  CheckmarkCircle02Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AutoRefresh } from "@/components/shared/auto-refresh";
import { RentalStatusBadge, PaymentStatusBadge } from "@/components/shared/status-badge";
import { apiFetch } from "@/lib/api";
import type { RentalOrder } from "@/lib/types";
import { formatCurrency, formatDate, formatDateTime } from "../../_lib/format";
import { ReviewDialog } from "./_components/review-dialog";

const STATUS_INFO: Record<
  RentalOrder["status"],
  { icon: IconSvgElement; title: string; description: string }
> = {
  PLACED: {
    icon: InformationCircleIcon,
    title: "Waiting for provider confirmation",
    description: "The provider hasn't confirmed this order yet. You'll be able to pay once they do.",
  },
  CONFIRMED: {
    icon: CreditCardIcon,
    title: "Ready for payment",
    description: "Your order has been confirmed by the provider. Complete payment to secure your rental.",
  },
  PAID: {
    icon: CheckmarkCircle02Icon,
    title: "Payment complete — pending pickup",
    description: "Your payment went through. The provider is getting the gear ready for pickup.",
  },
  PICKED_UP: {
    icon: Package01Icon,
    title: "You have the gear",
    description: "Enjoy your rental! Return it by the end date shown below.",
  },
  RETURNED: {
    icon: CheckmarkCircle02Icon,
    title: "Rental complete",
    description: "This rental has been returned. Leave a review for the gear you used below.",
  },
  CANCELLED: {
    icon: Cancel01Icon,
    title: "Order cancelled",
    description: "This order was cancelled and no further action is needed.",
  },
};

const OrderDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const result = await apiFetch<RentalOrder>(`/api/rentals/${id}`, { cache: "no-store" });

  if (!result.success) {
    notFound();
  }

  const order = result.data;
  const statusInfo = STATUS_INFO[order.status];

  return (
    <div className="space-y-6">
      <AutoRefresh />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Order #{order.id.slice(0, 8)}</h1>
          <p className="text-sm text-muted-foreground">
            Placed on {formatDate(order.createdAt)}
          </p>
        </div>
        <RentalStatusBadge status={order.status} className="text-sm" />
      </div>

      <Alert>
        <HugeiconsIcon icon={statusInfo.icon} size={16} />
        <AlertTitle>{statusInfo.title}</AlertTitle>
        <AlertDescription>{statusInfo.description}</AlertDescription>
      </Alert>

      {order.status === "CONFIRMED" && (
        <Button asChild>
          <Link href={`/dashboard/customer/orders/${order.id}/pay`}>
            <HugeiconsIcon icon={CreditCardIcon} size={16} />
            Pay Now
          </Link>
        </Button>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Rental Items</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {(order.items ?? []).map((item) => (
            <div key={item.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted">
                  {item.gearItem?.imageUrl ? (
                    <Image
                      src={item.gearItem.imageUrl}
                      alt={item.gearItem.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  ) : (
                    <HugeiconsIcon icon={Package01Icon} size={22} className="text-muted-foreground" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium">{item.gearItem?.name ?? "Gear item"}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.quantity} × {formatCurrency(item.pricePerDay)}/day
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1.5">
                <p className="font-medium">{formatCurrency(item.subtotal)}</p>
                {order.status === "RETURNED" && item.gearItem && (
                  <ReviewDialog
                    gearItemId={item.gearItemId}
                    gearItemName={item.gearItem.name}
                    rentalOrderId={order.id}
                  />
                )}
              </div>
            </div>
          ))}
          <Separator />
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <HugeiconsIcon icon={Calendar03Icon} size={16} />
              {formatDate(order.startDate)} – {formatDate(order.endDate)}
            </span>
            <span className="text-base font-semibold">Total: {formatCurrency(order.totalAmount)}</span>
          </div>
        </CardContent>
      </Card>

      {order.payment && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Payment
              <PaymentStatusBadge status={order.payment.status} />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5 text-sm text-muted-foreground">
            <p>Amount: {formatCurrency(order.payment.amount)}</p>
            <p>Transaction ID: {order.payment.transactionId}</p>
            {order.payment.paidAt && <p>Paid on {formatDateTime(order.payment.paidAt)}</p>}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default OrderDetailPage;
