import "server-only";
import { cookies } from "next/headers";
import type { ApiResponse } from "./types";

const BACKEND_API_URL = process.env.BACKEND_API_URL;

type ApiFetchOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  /** Forward to fetch's Next.js-specific cache/tag options. */
  next?: { revalidate?: number | false; tags?: string[] };
};

/**
 * Server-only fetch client for the GearUp backend. Always resolves to a
 * typed ApiResponse<T> (mirroring the backend's own success/error envelope)
 * instead of throwing, so every call site can branch on `.success` — used
 * by both read-only Server Component fetches and mutating Server Actions.
 * Callers that want a hard failure (e.g. notFound()/error boundary) should
 * check `.success` themselves and throw/notFound() explicitly.
 */
export async function apiFetch<T = unknown>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<ApiResponse<T>> {
  const { body, headers: headersInit, ...rest } = options;

  const headers = new Headers(headersInit);
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  if (accessToken) {
    headers.set("Cookie", `accessToken=${accessToken}`);
  }
  if (body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  try {
    const res = await fetch(`${BACKEND_API_URL}${path}`, {
      ...rest,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const json = (await res.json()) as ApiResponse<T>;
    return json;
  } catch {
    return {
      success: false,
      message: "Could not reach the server. Please check your connection and try again.",
      errorDetails: { name: "NetworkError" },
    };
  }
}
