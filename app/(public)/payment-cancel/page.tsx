import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";

const PaymentCancelPage = () => {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <HugeiconsIcon icon={Cancel01Icon} size={32} />
      </div>
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Payment was cancelled</h1>
        <p className="text-sm text-muted-foreground">
          No charge was made. You can try paying again from the order&apos;s page whenever
          you&apos;re ready.
        </p>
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

export default PaymentCancelPage;
