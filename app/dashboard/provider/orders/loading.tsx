import { Skeleton } from "@/components/ui/skeleton";
import { OrdersTableSkeleton } from "./_components/orders-table-skeleton";

const ProviderOrdersLoading = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Orders</h1>
          <p className="text-sm text-muted-foreground">Incoming rental orders for your gear.</p>
        </div>
        <Skeleton className="h-9 w-44" />
      </div>
      <OrdersTableSkeleton />
    </div>
  );
};

export default ProviderOrdersLoading;
