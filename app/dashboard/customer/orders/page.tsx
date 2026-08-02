import { Suspense } from "react";
import { AutoRefresh } from "@/components/shared/auto-refresh";
import { OrdersList } from "./_components/orders-list";
import { OrdersListSkeleton } from "./_components/orders-list-skeleton";
import { OrdersStatusFilter } from "./_components/orders-status-filter";

const OrdersPage = ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  return (
    <div className="space-y-6">
      <AutoRefresh />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">My Orders</h1>
          <p className="text-sm text-muted-foreground">Every rental order you&apos;ve placed.</p>
        </div>
        <OrdersStatusFilter />
      </div>
      <Suspense fallback={<OrdersListSkeleton />}>
        <OrdersList searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default OrdersPage;
