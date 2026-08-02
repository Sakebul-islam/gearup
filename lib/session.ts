import "server-only";
import { cookies } from "next/headers";
import { apiFetch } from "./api";
import type { User } from "./types";

export { DASHBOARD_PATH_BY_ROLE } from "./types";

export const getAccessToken = async (): Promise<string | null> => {
  const cookieStore = await cookies();
  return cookieStore.get("accessToken")?.value ?? null;
};

export const getCurrentUser = async (): Promise<User | null> => {
  const accessToken = await getAccessToken();
  if (!accessToken) return null;

  const result = await apiFetch<User>("/api/auth/me", { cache: "no-store" });
  if (!result.success) return null;
  return result.data;
};
