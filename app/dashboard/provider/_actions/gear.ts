"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { validationErrorResponse } from "@/lib/validation";
import type { ActionState } from "@/lib/types";
import { parseGearForm } from "../_lib/gear-validation";

export async function createGearAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { values, issues } = parseGearForm(formData);
  if (!values) return validationErrorResponse(issues);

  const result = await apiFetch("/api/provider/gear", {
    method: "POST",
    body: values,
  });

  if (result.success) {
    // revalidatePath before redirect() — redirect() throws, so anything
    // after it would never run.
    revalidatePath("/dashboard/provider/gear");
    revalidatePath("/dashboard/provider");
    redirect("/dashboard/provider/gear");
  }
  return result;
}

export async function updateGearAction(
  gearId: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { values, issues } = parseGearForm(formData);
  if (!values) return validationErrorResponse(issues);

  const result = await apiFetch(`/api/provider/gear/${gearId}`, {
    method: "PUT",
    body: values,
  });

  if (result.success) {
    revalidatePath("/dashboard/provider/gear");
    revalidatePath(`/dashboard/provider/gear/${gearId}/edit`);
    redirect("/dashboard/provider/gear");
  }
  return result;
}

export async function deleteGearAction(gearId: string): Promise<ActionState> {
  const result = await apiFetch(`/api/provider/gear/${gearId}`, {
    method: "DELETE",
  });

  if (result.success) {
    revalidatePath("/dashboard/provider/gear");
    revalidatePath("/dashboard/provider");
  }
  return result;
}
