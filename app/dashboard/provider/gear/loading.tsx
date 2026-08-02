import { HugeiconsIcon } from "@hugeicons/react";
import { InformationCircleIcon } from "@hugeicons/core-free-icons";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { GearInventorySkeleton } from "./_components/gear-inventory-skeleton";

const ProviderGearLoading = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">My Gear</h1>
          <p className="text-sm text-muted-foreground">
            Manage the items you have listed for rent.
          </p>
        </div>
        <Skeleton className="h-9 w-28" />
      </div>

      <Alert>
        <HugeiconsIcon icon={InformationCircleIcon} size={16} />
        <AlertDescription>
          This list is built from your order history, so a brand-new item won&apos;t appear here
          until it receives its first order. Creating, editing, and deleting gear always work
          regardless.
        </AlertDescription>
      </Alert>

      <GearInventorySkeleton />
    </div>
  );
};

export default ProviderGearLoading;
