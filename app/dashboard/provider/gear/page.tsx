import { Suspense } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { GearInventory } from "./_components/gear-inventory";
import { GearInventorySkeleton } from "./_components/gear-inventory-skeleton";

const ProviderGearPage = ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">My Gear</h1>
          <p className="text-sm text-muted-foreground">
            Manage the items you have listed for rent.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/provider/gear/new">
            <HugeiconsIcon icon={PlusSignIcon} size={16} />
            Add Gear
          </Link>
        </Button>
      </div>

      <Suspense fallback={<GearInventorySkeleton />}>
        <GearInventory searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default ProviderGearPage;
