import { PaymentsListSkeleton } from "./_components/payments-list-skeleton";

const PaymentsLoading = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Payments</h1>
        <p className="text-sm text-muted-foreground">Your payment history for rental orders.</p>
      </div>
      <PaymentsListSkeleton />
    </div>
  );
};

export default PaymentsLoading;
