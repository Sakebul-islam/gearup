import "server-only";
import { apiFetch } from "@/lib/api";
import type { GearItem, RentalOrder } from "@/lib/types";

/**
 * TEMPORARY WORKAROUND — the backend does not yet expose a
 * `GET /api/provider/gear` list endpoint (a real gap, pending separate
 * approval from the project owner; not something this slice should add).
 *
 * Until that endpoint exists, we derive the provider's gear inventory by
 * scanning their incoming orders (`GET /api/provider/orders?limit=100`) and
 * de-duplicating `order.items[].gearItem` by id. This means:
 *   - Gear that has NEVER been ordered will not appear in this list yet.
 *   - Create / edit / delete are unaffected — those hit their own real,
 *     working endpoints (`POST|PUT|DELETE /api/provider/gear[/:id]`)
 *     regardless of what this derived list shows.
 *
 * Swap this out for a direct `GET /api/provider/gear` call once the backend
 * endpoint ships.
 */
export async function getProviderGearFromOrders(): Promise<{
  gear: GearItem[];
  error?: string;
}> {
  const result = await apiFetch<RentalOrder[]>("/api/provider/orders?limit=100", {
    cache: "no-store",
  });

  if (!result.success) {
    return { gear: [], error: result.message };
  }

  const byId = new Map<string, GearItem>();
  for (const order of result.data) {
    for (const item of order.items ?? []) {
      if (item.gearItem && !byId.has(item.gearItem.id)) {
        byId.set(item.gearItem.id, item.gearItem);
      }
    }
  }

  return { gear: Array.from(byId.values()) };
}
