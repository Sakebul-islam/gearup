"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { validationErrorResponse } from "@/lib/validation";
import type { ActionState } from "@/lib/types";
import { parseGearForm } from "../_lib/gear-validation";

export const createGearAction = async (_prevState: ActionState, formData: FormData): Promise<ActionState> => {
  const { values, issues } = parseGearForm(formData);
  if (!values) return validationErrorResponse(issues);

  const result = await apiFetch("/api/provider/gear", {
    method: "POST",
    body: values,
  });

  if (result.success) {
    revalidatePath("/dashboard/provider/gear");
    revalidatePath("/dashboard/provider");
    revalidateTag(CACHE_TAGS.gear, "max");
    redirect("/dashboard/provider/gear");
  }
  return result;
};

export const updateGearAction = async (gearId: string, _prevState: ActionState, formData: FormData): Promise<ActionState> => {
  const { values, issues } = parseGearForm(formData);
  if (!values) return validationErrorResponse(issues);

  const result = await apiFetch(`/api/provider/gear/${gearId}`, {
    method: "PUT",
    body: values,
  });

  if (result.success) {
    revalidatePath("/dashboard/provider/gear");
    revalidatePath(`/dashboard/provider/gear/${gearId}/edit`);
    revalidateTag(CACHE_TAGS.gear, "max");
    redirect("/dashboard/provider/gear");
  }
  return result;
};

export const deleteGearAction = async (gearId: string): Promise<ActionState> => {
  const result = await apiFetch(`/api/provider/gear/${gearId}`, {
    method: "DELETE",
  });

  if (result.success) {
    revalidatePath("/dashboard/provider/gear");
    revalidatePath("/dashboard/provider");
    revalidateTag(CACHE_TAGS.gear, "max");
  }
  return result;
};
