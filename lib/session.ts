import "server-only";
import { cookies } from "next/headers";
import { apiFetch } from "./api";
import type { User } from "./types";

// Re-exported for convenience on the server side. Client Components must
// import DASHBOARD_PATH_BY_ROLE from "@/lib/types" directly instead — this
// module is guarded by "server-only" and importing anything from it (even a
// plain constant) pulls that guard into the client bundle and breaks the build.
export { DASHBOARD_PATH_BY_ROLE } from "./types";

export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get("accessToken")?.value ?? null;
}

/**
 * Current authenticated user, re-verified against the backend on every call
 * (GET /api/auth/me) — never trusts the JWT payload alone. Returns null for
 * guests or an invalid/expired/suspended session.
 */
export async function getCurrentUser(): Promise<User | null> {
  const accessToken = await getAccessToken();
  if (!accessToken) return null;

  const result = await apiFetch<User>("/api/auth/me", { cache: "no-store" });
  if (!result.success) return null;
  return result.data;
}
