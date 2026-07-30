"use server";

import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import type { ActionState, ApiResponse, Payment } from "@/lib/types";

type CreatePaymentData = {
  checkoutUrl: string;
  sessionId: string;
  payment: Payment;
};

/**
 * Kicks off a real Stripe Checkout session for a CONFIRMED order and sends
 * the browser there. Bound to a rentalOrderId and driven via useActionState
 * from a plain <form action={formAction}> — on success this redirects (which
 * throws internally and navigates away), so the component only ever observes
 * this resolving on the *failure* path (e.g. order not CONFIRMED yet).
 */
export async function createPaymentAction(
  rentalOrderId: string,
  _prevState: ActionState,
  _formData: FormData,
): Promise<ActionState> {
  const result = await apiFetch<CreatePaymentData>("/api/payments/create", {
    method: "POST",
    body: { rentalOrderId },
  });

  if (!result.success) return result;

  redirect(result.data.checkoutUrl);
}

/**
 * Verifies a completed Stripe Checkout session server-side and marks the
 * order PAID. Called directly (awaited) from the /payment-success Server
 * Component during render — no form/user interaction involved, so (unlike
 * createPaymentAction above) this keeps its precise ApiResponse<Payment>
 * return type instead of widening to the useActionState-shaped ActionState.
 */
export async function confirmPaymentAction(sessionId: string): Promise<ApiResponse<Payment>> {
  return apiFetch<Payment>("/api/payments/confirm", {
    method: "POST",
    body: { sessionId },
  });
}
