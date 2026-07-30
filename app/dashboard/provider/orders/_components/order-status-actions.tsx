"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { updateOrderStatusAction } from "../../_actions/orders";
import type { RentalStatus } from "@/lib/types";

type NextAction = {
  status: RentalStatus;
  label: string;
  toastMessage: string;
  variant?: "default" | "outline" | "destructive";
};

// Only the transitions a provider is actually allowed to make from each
// status — matches the backend's own transition rules, so there are no
// dead-end buttons that would 400 on click.
const NEXT_ACTIONS: Record<RentalStatus, NextAction[]> = {
  PLACED: [
    { status: "CONFIRMED", label: "Confirm", toastMessage: "Order confirmed", variant: "default" },
    { status: "CANCELLED", label: "Cancel", toastMessage: "Order cancelled", variant: "destructive" },
  ],
  CONFIRMED: [
    { status: "CANCELLED", label: "Cancel", toastMessage: "Order cancelled", variant: "destructive" },
  ],
  PAID: [
    {
      status: "PICKED_UP",
      label: "Mark Picked Up",
      toastMessage: "Order marked as picked up",
      variant: "default",
    },
  ],
  PICKED_UP: [
    {
      status: "RETURNED",
      label: "Mark Returned",
      toastMessage: "Order marked as returned",
      variant: "default",
    },
  ],
  RETURNED: [],
  CANCELLED: [],
};

export function OrderStatusActions({ orderId, status }: { orderId: string; status: RentalStatus }) {
  const [pending, startTransition] = useTransition();
  const [pendingStatus, setPendingStatus] = useState<RentalStatus | null>(null);
  const actions = NEXT_ACTIONS[status];

  if (actions.length === 0) return null;

  const handleClick = (action: NextAction) => {
    setPendingStatus(action.status);
    startTransition(async () => {
      const result = await updateOrderStatusAction(orderId, action.status);
      if (!result?.success) toast.error(result?.message ?? "Something went wrong. Please try again.");
      else toast.success(action.toastMessage);
      setPendingStatus(null);
    });
  };

  return (
    <div className="flex justify-end gap-2">
      {actions.map((action) => (
        <Button
          key={action.status}
          size="sm"
          variant={action.variant ?? "default"}
          disabled={pending}
          onClick={() => handleClick(action)}
        >
          {pending && pendingStatus === action.status ? "Updating..." : action.label}
        </Button>
      ))}
    </div>
  );
}
