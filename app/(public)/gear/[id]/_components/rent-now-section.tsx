import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { RentNowForm } from "./rent-now-form";
import type { BookedRange, GearItem, User } from "@/lib/types";

type GearWithAvailability = GearItem & { bookedRanges: BookedRange[] };

export const RentNowSection = ({
  gear,
  user,
}: {
  gear: GearWithAvailability;
  user: User | null;
}) => {
  const inStock = gear.isAvailable && gear.stock > 0;

  if (!inStock) {
    return (
      <Alert>
        <AlertTitle>Currently unavailable</AlertTitle>
        <AlertDescription>
          This gear item is out of stock right now. Check back later or browse similar gear.
        </AlertDescription>
      </Alert>
    );
  }

  if (!user) {
    return (
      <div className="space-y-3 rounded-2xl border border-border p-5 text-center">
        <p className="text-sm text-muted-foreground">Log in to rent this gear.</p>
        <Button asChild className="w-full">
          <Link href={`/auth/login?redirectTo=/gear/${gear.id}`}>Login to rent this gear</Link>
        </Button>
      </div>
    );
  }

  if (user.role !== "CUSTOMER") {
    return (
      <Alert>
        <AlertTitle>Renting is for customer accounts</AlertTitle>
        <AlertDescription>
          {user.role === "PROVIDER"
            ? "Provider accounts manage gear listings, not rentals. Switch to a customer account to rent gear."
            : "Admin accounts can't place rental orders."}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <RentNowForm
      gearId={gear.id}
      pricePerDay={gear.pricePerDay}
      stock={gear.stock}
      bookedRanges={gear.bookedRanges}
    />
  );
};
