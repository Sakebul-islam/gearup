"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";
import type { ActionState, UserStatus } from "@/lib/types";

export async function updateUserStatusAction(
  userId: string,
  status: UserStatus,
): Promise<ActionState> {
  const result = await apiFetch(`/api/admin/users/${userId}`, {
    method: "PATCH",
    body: { status },
  });
  if (result.success) revalidatePath("/dashboard/admin/users");
  return result;
}
