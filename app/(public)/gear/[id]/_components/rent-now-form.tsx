"use client";

import { useActionState, useState } from "react";
import type { DateRange } from "react-day-picker";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon, MinusSignIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormFieldError, fieldError } from "@/components/shared/form-field-error";
import { useActionToast } from "@/lib/hooks/use-action-toast";
import { formatCurrency, calculateRentalDays } from "@/lib/format";
import { createRentalAction } from "@/app/(public)/gear/_actions/rentals";
import { DateRangePicker } from "./date-range-picker";
import type { ActionState, BookedRange } from "@/lib/types";

export const RentNowForm = ({
  gearId,
  pricePerDay,
  stock,
  bookedRanges,
}: {
  gearId: string;
  pricePerDay: number;
  stock: number;
  bookedRanges: BookedRange[];
}) => {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    createRentalAction.bind(null, gearId),
    null,
  );
  useActionToast(state);
  const issues = state && !state.success ? state.errorDetails?.issues : undefined;

  const [quantity, setQuantity] = useState(1);
  const [range, setRange] = useState<DateRange | undefined>(undefined);

  const clampQuantity = (next: number) =>
    Number.isFinite(next) ? Math.min(Math.max(next, 1), stock) : 1;

  const days = range?.from && range?.to ? calculateRentalDays(range.from, range.to) : 0;
  const total = pricePerDay * quantity * days;

  return (
    <form action={formAction} className="space-y-4 rounded-2xl border border-border p-5">
      <h2 className="font-medium">Rent this gear</h2>

      <div className="space-y-1">
        <Label htmlFor="quantity">Quantity</Label>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            disabled={quantity <= 1}
            onClick={() => setQuantity((current) => clampQuantity(current - 1))}
            aria-label="Decrease quantity"
          >
            <HugeiconsIcon icon={MinusSignIcon} size={14} />
          </Button>
          <Input
            id="quantity"
            name="quantity"
            type="number"
            inputMode="numeric"
            min={1}
            max={stock}
            step={1}
            value={quantity}
            onChange={(event) => setQuantity(clampQuantity(Number(event.target.value)))}
            className="w-16 text-center"
          />
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            disabled={quantity >= stock}
            onClick={() => setQuantity((current) => clampQuantity(current + 1))}
            aria-label="Increase quantity"
          >
            <HugeiconsIcon icon={PlusSignIcon} size={14} />
          </Button>
          <span className="text-xs text-muted-foreground">{stock} in stock</span>
        </div>
        <FormFieldError message={fieldError(issues, "quantity")} />
      </div>

      <div className="space-y-1">
        <Label>Pick-up &amp; return dates</Label>
        <DateRangePicker
          range={range}
          onChange={setRange}
          bookedRanges={bookedRanges}
          stock={stock}
          quantity={quantity}
        />
        <p className="text-xs text-muted-foreground">
          The second date is when you&apos;ll return the gear — that day itself isn&apos;t billed.
        </p>
        <FormFieldError
          message={fieldError(issues, "startDate") ?? fieldError(issues, "endDate")}
        />
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
        <span className="text-muted-foreground">
          {days > 0
            ? `${formatCurrency(pricePerDay)} × ${quantity} × ${days} day${days > 1 ? "s" : ""}`
            : "Select dates to see the total"}
        </span>
        <span className="text-lg font-semibold">{formatCurrency(total)}</span>
      </div>

      <Button type="submit" className="w-full" disabled={pending || days === 0}>
        {pending ? "Placing order..." : "Rent Now"}
      </Button>
    </form>
  );
};
