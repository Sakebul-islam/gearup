import "server-only";
import { cookies } from "next/headers";
import type { ApiResponse } from "./types";

const BACKEND_API_URL = process.env.BACKEND_API_URL;

type ApiFetchOptions = Omit<RequestInit, "body"> & {
  body?: unknown;

  next?: { revalidate?: number | false; tags?: string[] };
};

export const apiFetch = async <T = unknown>(path: string, options: ApiFetchOptions = {}): Promise<ApiResponse<T>> => {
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
};
