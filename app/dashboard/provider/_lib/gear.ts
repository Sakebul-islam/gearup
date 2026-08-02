import "server-only";
import { apiFetch } from "@/lib/api";
import type { ApiMeta, GearItem } from "@/lib/types";

export const getMyGear = async (params: { page?: number; limit?: number } = {}): Promise<{
  gear: GearItem[];
  meta?: ApiMeta;
  error?: string;
}> => {
  const qs = new URLSearchParams();
  if (params.page) qs.set("page", String(params.page));
  if (params.limit) qs.set("limit", String(params.limit));

  const result = await apiFetch<GearItem[]>(`/api/provider/gear?${qs.toString()}`, {
    cache: "no-store",
  });

  if (!result.success) {
    return { gear: [], error: result.message };
  }
  return { gear: result.data, meta: result.meta };
};
