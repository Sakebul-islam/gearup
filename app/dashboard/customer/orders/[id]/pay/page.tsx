import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { InformationCircleIcon, ShieldIcon } from "@hugeicons/core-free-icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AutoRefresh } from "@/components/shared/auto-refresh";
import { apiFetch } from "@/lib/api";
import type { RentalOrder } from "@/lib/types";
import { formatCurrency, formatDate } from "../../../_lib/format";
import { PayForm } from "./_components/pay-form";

const PayOrderPage = async ({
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
  const isPayable = order.status === "CONFIRMED";

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <AutoRefresh />
      <div>
        <h1 className="text-2xl font-semibold">Pay for Order</h1>
        <p className="text-sm text-muted-foreground">Order #{order.id.slice(0, 8)}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          {(order.items ?? []).map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <span className="text-muted-foreground">
                {item.gearItem?.name ?? "Gear item"} × {item.quantity}
              </span>
              <span>{formatCurrency(item.subtotal)}</span>
            </div>
          ))}
          <Separator />
          <div className="flex items-center justify-between text-muted-foreground">
            <span>Rental period</span>
            <span>
              {formatDate(order.startDate)} – {formatDate(order.endDate)}
            </span>
          </div>
          <div className="flex items-center justify-between text-base font-semibold">
            <span>Total</span>
            <span>{formatCurrency(order.totalAmount)}</span>
          </div>
        </CardContent>
      </Card>

      {isPayable ? (
        <div className="space-y-3">
          <PayForm rentalOrderId={order.id} />
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <HugeiconsIcon icon={ShieldIcon} size={14} />
            Payments are processed securely by Stripe. GearUp never sees your card details.
          </p>
        </div>
      ) : (
        <Alert>
          <HugeiconsIcon icon={InformationCircleIcon} size={16} />
          <AlertTitle>This order isn&apos;t ready for payment</AlertTitle>
          <AlertDescription>
            {order.status === "PLACED"
              ? "Please wait for the provider to confirm this order before paying."
              : "This order is no longer awaiting payment."}
          </AlertDescription>
        </Alert>
      )}

      <Button asChild variant="ghost" className="w-full">
        <Link href={`/dashboard/customer/orders/${order.id}`}>Back to order details</Link>
      </Button>
    </div>
  );
};

export default PayOrderPage;
