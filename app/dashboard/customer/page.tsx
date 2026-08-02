import { Suspense } from "react";
import { OverviewContent } from "./_components/overview-content";
import { OverviewSkeleton } from "./_components/overview-skeleton";

const CustomerOverviewPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          A quick look at your rentals, activity, and spending.
        </p>
      </div>
      <Suspense fallback={<OverviewSkeleton />}>
        <OverviewContent />
      </Suspense>
    </div>
  );
};

export default CustomerOverviewPage;
