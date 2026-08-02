"use server";

import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import type { ActionState, ApiResponse, Payment } from "@/lib/types";

type CreatePaymentData = {
  checkoutUrl: string;
  sessionId: string;
  payment: Payment;
};

export const createPaymentAction = async (rentalOrderId: string, _prevState: ActionState, _formData: FormData): Promise<ActionState> => {
  const result = await apiFetch<CreatePaymentData>("/api/payments/create", {
    method: "POST",
    body: { rentalOrderId },
  });

  if (!result.success) return result;

  redirect(result.data.checkoutUrl);
};

/** Safe to call from RSC pages — must not revalidatePath/updateTag during render. */
export const confirmPaymentAction = async (sessionId: string): Promise<ApiResponse<Payment>> => {
  return apiFetch<Payment>("/api/payments/confirm", {
    method: "POST",
    body: { sessionId },
  });
};
