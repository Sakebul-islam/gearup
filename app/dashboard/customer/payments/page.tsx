import { Suspense } from "react";
import { PaymentsList } from "./_components/payments-list";
import { PaymentsListSkeleton } from "./_components/payments-list-skeleton";

const PaymentsPage = ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Payments</h1>
        <p className="text-sm text-muted-foreground">Your payment history for rental orders.</p>
      </div>
      <Suspense fallback={<PaymentsListSkeleton />}>
        <PaymentsList searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default PaymentsPage;
