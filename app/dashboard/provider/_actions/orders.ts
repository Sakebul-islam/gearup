"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { apiFetch } from "@/lib/api";
import { CACHE_TAGS } from "@/lib/cache-tags";
import type { ActionState, RentalStatus } from "@/lib/types";

export const updateOrderStatusAction = async (orderId: string, status: RentalStatus): Promise<ActionState> => {
  const result = await apiFetch(`/api/provider/orders/${orderId}`, {
    method: "PATCH",
    body: { status },
  });

  if (result.success) {
    revalidatePath("/dashboard/provider/orders");
    revalidatePath("/dashboard/provider");
    revalidatePath(`/dashboard/customer/orders/${orderId}`);
    revalidatePath(`/dashboard/customer/orders/${orderId}/pay`);
    revalidatePath("/dashboard/customer/orders");
    revalidatePath("/dashboard/customer");
    revalidateTag(CACHE_TAGS.rentals, "max");
  }
  return result;
};
