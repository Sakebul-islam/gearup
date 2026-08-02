"use server";

import { revalidatePath, updateTag } from "next/cache";
import { apiFetch } from "@/lib/api";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { createValidator, validationErrorResponse } from "@/lib/validation";
import type { ActionState } from "@/lib/types";

export const createReviewAction = async (gearItemId: string, rentalOrderId: string, _prevState: ActionState, formData: FormData): Promise<ActionState> => {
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
    updateTag(CACHE_TAGS.gear);
  }
  return result;
};
