"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { createValidator, validationErrorResponse } from "@/lib/validation";
import type { ActionState, RentalOrder } from "@/lib/types";

/**
 * Places a single-gear-item rental order (the gear detail page's "Rent Now"
 * flow). `gearItemId` is bound by the caller via .bind(null, gear.id), so the
 * client form only needs to submit quantity/startDate/endDate.
 */
export async function createRentalAction(
  gearItemId: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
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

  // Renting decrements gear stock, so the detail page's availability/stock
  // display needs to be refreshed on next visit.
  revalidatePath(`/gear/${gearItemId}`);
  redirect(`/dashboard/customer/orders/${result.data.id}`);
}
