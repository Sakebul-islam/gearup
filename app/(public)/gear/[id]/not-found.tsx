import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { PackageIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";

const GearNotFound = () => {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <HugeiconsIcon icon={PackageIcon} size={28} />
      </div>
      <div className="space-y-1">
        <h1 className="text-xl font-semibold">Gear item not found</h1>
        <p className="text-sm text-muted-foreground">
          This listing may have been removed, rented out permanently, or the link is
          incorrect.
        </p>
      </div>
      <Button asChild>
        <Link href="/gear">Browse other gear</Link>
      </Button>
    </div>
  );
};

export default GearNotFound;
