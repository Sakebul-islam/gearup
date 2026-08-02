import { Skeleton } from "@/components/ui/skeleton";
import { OrdersListSkeleton } from "./_components/orders-list-skeleton";

const OrdersLoading = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">My Orders</h1>
          <p className="text-sm text-muted-foreground">Every rental order you&apos;ve placed.</p>
        </div>
        <Skeleton className="h-9 w-44" />
      </div>
      <OrdersListSkeleton />
    </div>
  );
};

export default OrdersLoading;
