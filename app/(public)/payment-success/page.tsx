import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon, AlertCircleIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { confirmPaymentAction } from "@/app/dashboard/customer/_actions/payments";
import { formatCurrency } from "@/app/dashboard/customer/_lib/format";

const ErrorState = ({ message }: { message: string }) => {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <HugeiconsIcon icon={AlertCircleIcon} size={32} />
      </div>
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">We couldn&apos;t confirm your payment</h1>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/dashboard/customer/orders">View my orders</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/customer">Go to dashboard</Link>
        </Button>
      </div>
    </div>
  );
};

const PaymentSuccessPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) => {
  const { session_id: sessionId } = await searchParams;

  if (!sessionId) {
    return (
      <ErrorState message="No payment session was found on this link. If you completed a checkout, check your orders — it may already be confirmed." />
    );
  }

  const result = await confirmPaymentAction(sessionId);

  if (!result.success) {
    return <ErrorState message={result.message} />;
  }

  const payment = result.data;

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400">
        <HugeiconsIcon icon={CheckmarkCircle02Icon} size={32} />
      </div>
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Payment successful</h1>
        <p className="text-sm text-muted-foreground">
          Your payment of {formatCurrency(payment.amount)} was received. Your order is now marked
          as paid.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href={`/dashboard/customer/orders/${payment.rentalOrderId}`}>View order</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/customer">Go to dashboard</Link>
        </Button>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;
