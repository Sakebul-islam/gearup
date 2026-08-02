import { Suspense } from "react";
import { AutoRefresh } from "@/components/shared/auto-refresh";
import { OrdersTable } from "./_components/orders-table";
import { OrdersTableSkeleton } from "./_components/orders-table-skeleton";
import { OrdersStatusFilter } from "./_components/orders-status-filter";

const ProviderOrdersPage = ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  return (
    <div className="space-y-6">
      <AutoRefresh />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Orders</h1>
          <p className="text-sm text-muted-foreground">Incoming rental orders for your gear.</p>
        </div>
        <OrdersStatusFilter />
      </div>
      <Suspense fallback={<OrdersTableSkeleton />}>
        <OrdersTable searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default ProviderOrdersPage;
