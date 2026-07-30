"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { createValidator, validationErrorResponse } from "@/lib/validation";
import { DASHBOARD_PATH_BY_ROLE } from "@/lib/session";
import type { ActionState, User } from "@/lib/types";

const ACCESS_TOKEN_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: 60 * 60 * 24 * 7, // matches backend JWT_ACCESS_EXPIRES_IN=7d
};

export async function loginAction(
  redirectTo: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const v = createValidator();
  const email = v.email(formData, "email");
  const password = v.requiredString(formData, "password", { min: 1 });
  if (!v.isValid()) return validationErrorResponse(v.issues);

  const result = await apiFetch<{ accessToken: string; user: User }>("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });
  if (!result.success) return result;

  const cookieStore = await cookies();
  cookieStore.set("accessToken", result.data.accessToken, ACCESS_TOKEN_COOKIE_OPTIONS);
  redirect(redirectTo || DASHBOARD_PATH_BY_ROLE[result.data.user.role]);
}

export async function registerAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const v = createValidator();
  const name = v.requiredString(formData, "name", { min: 2, max: 255 });
  const email = v.email(formData, "email");
  const password = v.requiredString(formData, "password", { min: 6, max: 128 });
  const phone = v.optionalString(formData, "phone", { max: 30 });
  const address = v.optionalString(formData, "address", { max: 500 });
  const role = v.requiredEnum(formData, "role", ["CUSTOMER", "PROVIDER"] as const);
  if (!v.isValid()) return validationErrorResponse(v.issues);

  const registerResult = await apiFetch<User>("/api/auth/register", {
    method: "POST",
    body: { name, email, password, phone, address, role },
  });
  if (!registerResult.success) return registerResult;

  // Auto-login with the same credentials right after registering, for a
  // smoother first-run experience than bouncing the user to /auth/login.
  const loginResult = await apiFetch<{ accessToken: string; user: User }>("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });
  if (!loginResult.success) {
    // Account was created successfully; fall back to a manual login.
    redirect("/auth/login");
  }

  const cookieStore = await cookies();
  cookieStore.set("accessToken", loginResult.data.accessToken, ACCESS_TOKEN_COOKIE_OPTIONS);
  redirect(DASHBOARD_PATH_BY_ROLE[loginResult.data.user.role]);
}
