"use client";

import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { HugeiconsIcon } from "@hugeicons/react";
import { Calendar03Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { toDateInputValue } from "@/lib/format";
import type { BookedRange } from "@/lib/types";

function startOfToday(): Date {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

/**
 * A day is unavailable for the currently-requested quantity if the units
 * already booked across that day (from active, non-cancelled orders) plus
 * what this customer is asking for would exceed total stock. Booking ranges
 * are half-open — [startDate, endDate) — matching how the backend computes
 * rental days (the return day itself isn't an occupied day).
 */
function makeIsOverbooked(bookedRanges: BookedRange[], stock: number, quantity: number) {
  return (date: Date) => {
    const bookedOnDay = bookedRanges.reduce((sum, range) => {
      const start = new Date(range.startDate);
      const end = new Date(range.endDate);
      return date >= start && date < end ? sum + range.quantity : sum;
    }, 0);
    return bookedOnDay + quantity > stock;
  };
}

function formatLabel(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/**
 * Range date picker for the "Rent Now" form. Manages its own open/selection
 * state, reports the selected range up via onChange for price calculations,
 * and writes the chosen range into two hidden inputs (startDate/endDate,
 * YYYY-MM-DD) so a native form submission carries the dates without any
 * extra wiring.
 */
export function DateRangePicker({
  range,
  onChange,
  bookedRanges,
  stock,
  quantity,
}: {
  range: DateRange | undefined;
  onChange: (range: DateRange | undefined) => void;
  bookedRanges: BookedRange[];
  stock: number;
  quantity: number;
}) {
  const [open, setOpen] = useState(false);
  const isOverbooked = makeIsOverbooked(bookedRanges, stock, quantity);

  const label = range?.from
    ? range.to
      ? `${formatLabel(range.from)} – ${formatLabel(range.to)}`
      : `${formatLabel(range.from)} – Select return date`
    : "Select pick-up & return dates";

  return (
    <div>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className={cn(
              "w-full justify-start font-normal",
              !range?.from && "text-muted-foreground",
            )}
          >
            <HugeiconsIcon icon={Calendar03Icon} size={16} data-icon="inline-start" />
            {label}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="range"
            selected={range}
            onSelect={(next) => {
              onChange(next);
              if (next?.from && next?.to) setOpen(false);
            }}
            numberOfMonths={1}
            disabled={[{ before: startOfToday() }, isOverbooked]}
            defaultMonth={range?.from ?? startOfToday()}
          />
        </PopoverContent>
      </Popover>
      <input
        type="hidden"
        name="startDate"
        value={range?.from ? toDateInputValue(range.from) : ""}
      />
      <input type="hidden" name="endDate" value={range?.to ? toDateInputValue(range.to) : ""} />
    </div>
  );
}
