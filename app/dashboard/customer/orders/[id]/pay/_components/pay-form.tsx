"use client";

import { useActionState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CreditCardIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { useActionToast } from "@/lib/hooks/use-action-toast";
import { createPaymentAction } from "@/app/dashboard/customer/_actions/payments";

export function PayForm({ rentalOrderId }: { rentalOrderId: string }) {
  const [state, formAction, pending] = useActionState(
    createPaymentAction.bind(null, rentalOrderId),
    null,
  );

  // On success the action redirects server-side to Stripe Checkout, so this
  // component only ever observes `state` resolving on the failure path.
  useActionToast(state);

  return (
    <form action={formAction}>
      <Button type="submit" disabled={pending} size="lg" className="w-full">
        <HugeiconsIcon icon={CreditCardIcon} size={18} />
        {pending ? "Redirecting to Stripe..." : "Pay with Stripe"}
      </Button>
    </form>
  );
}
