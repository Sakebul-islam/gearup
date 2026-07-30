"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";
import type { ActionState, RentalStatus } from "@/lib/types";

export async function updateOrderStatusAction(
  orderId: string,
  status: RentalStatus,
): Promise<ActionState> {
  const result = await apiFetch(`/api/provider/orders/${orderId}`, {
    method: "PATCH",
    body: { status },
  });

  if (result.success) {
    revalidatePath("/dashboard/provider/orders");
    revalidatePath("/dashboard/provider");
  }
  return result;
}
