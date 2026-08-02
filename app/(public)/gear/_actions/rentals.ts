"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { createValidator, validationErrorResponse } from "@/lib/validation";
import type { ActionState, RentalOrder } from "@/lib/types";

export const createRentalAction = async (gearItemId: string, _prevState: ActionState, formData: FormData): Promise<ActionState> => {
  const v = createValidator();
  const quantity = v.requiredNumber(formData, "quantity", { min: 1, integer: true });
  const startDate = v.requiredString(formData, "startDate");
  const endDate = v.requiredString(formData, "endDate");
  if (v.isValid() && startDate && endDate && endDate <= startDate) {
    v.fail("endDate", "endDate must be after startDate");
  }
  if (!v.isValid()) return validationErrorResponse(v.issues);

  const result = await apiFetch<RentalOrder>("/api/rentals", {
    method: "POST",
    body: {
      items: [{ gearItemId, quantity }],
      startDate,
      endDate,
    },
  });
  if (!result.success) return result;

  revalidatePath(`/gear/${gearItemId}`);
  redirect(`/dashboard/customer/orders/${result.data.id}`);
};
