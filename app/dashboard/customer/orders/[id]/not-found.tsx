import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ShoppingCart01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";

const OrderNotFound = () => {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <HugeiconsIcon icon={ShoppingCart01Icon} size={26} />
      </div>
      <div className="space-y-1">
        <h1 className="text-xl font-semibold">Order not found</h1>
        <p className="text-sm text-muted-foreground">
          This order doesn&apos;t exist or doesn&apos;t belong to your account.
        </p>
      </div>
      <Button asChild>
        <Link href="/dashboard/customer/orders">Back to my orders</Link>
      </Button>
    </div>
  );
};

export default OrderNotFound;
