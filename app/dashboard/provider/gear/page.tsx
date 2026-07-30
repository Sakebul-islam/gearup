import { Suspense } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { GearInventory } from "./_components/gear-inventory";
import { GearInventorySkeleton } from "./_components/gear-inventory-skeleton";

export default function ProviderGearPage() {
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

      <Alert>
        <HugeiconsIcon icon={InformationCircleIcon} size={16} />
        <AlertDescription>
          This list is built from your order history, so a brand-new item won&apos;t appear here
          until it receives its first order. Creating, editing, and deleting gear always work
          regardless.
        </AlertDescription>
      </Alert>

      <Suspense fallback={<GearInventorySkeleton />}>
        <GearInventory />
      </Suspense>
    </div>
  );
}
