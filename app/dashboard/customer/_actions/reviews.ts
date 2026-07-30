"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";
import { createValidator, validationErrorResponse } from "@/lib/validation";
import type { ActionState } from "@/lib/types";

export async function createReviewAction(
  gearItemId: string,
  rentalOrderId: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const v = createValidator();
  const rating = v.requiredNumber(formData, "rating", { min: 1, max: 5, integer: true });
  const comment = v.optionalString(formData, "comment", { max: 1000 });
  if (!v.isValid()) return validationErrorResponse(v.issues);

  const result = await apiFetch("/api/reviews", {
    method: "POST",
    body: { gearItemId, rentalOrderId, rating, comment },
  });
  if (result.success) {
    revalidatePath(`/dashboard/customer/orders/${rentalOrderId}`);
  }
  return result;
}
