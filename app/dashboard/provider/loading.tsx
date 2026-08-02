import { OverviewSkeleton } from "./_components/overview-skeleton";

const ProviderOverviewLoading = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          A quick look at your gear, incoming orders, and what needs your attention.
        </p>
      </div>
      <OverviewSkeleton />
    </div>
  );
};

export default ProviderOverviewLoading;
