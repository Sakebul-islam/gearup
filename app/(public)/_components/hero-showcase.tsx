import Image from "next/image";
import { apiFetch } from "@/lib/api";
import type { Category } from "@/lib/types";

// Original static illustrations bundled with the app (public/images/categories)
// — not sourced from the backend, since the seeded gear photos are just
// solid-color placeholders, not real imagery. The category *list* is still
// live from the API; only the artwork per category is a static local asset,
// with a neutral fallback gradient for any category we don't have art for.
const CATEGORY_IMAGE: Record<string, string> = {
  Camping: "/images/categories/camping.svg",
  Cycling: "/images/categories/cycling.svg",
  "Water Sports": "/images/categories/water-sports.svg",
  "Winter Sports": "/images/categories/winter-sports.svg",
};

async function getCategories(): Promise<Category[]> {
  const result = await apiFetch<Category[]>("/api/categories", {
    next: { revalidate: 300 },
  });
  return result.success ? result.data : [];
}

export async function HeroShowcase() {
  const categories = await getCategories();
  const items = categories.slice(0, 4);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="relative mx-auto grid w-full max-w-sm grid-cols-2 gap-4 sm:max-w-md">
      {items.map((category, index) => {
        const image = CATEGORY_IMAGE[category.name];
        return (
          <div
            key={category.id}
            className="group relative aspect-square overflow-hidden rounded-3xl bg-muted"
            style={{ transform: index % 2 === 0 ? "translateY(-0.5rem)" : "translateY(0.5rem)" }}
          >
            {image ? (
              <Image
                src={image}
                alt={category.name}
                fill
                sizes="(min-width: 640px) 220px, 45vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="size-full bg-linear-to-br from-primary/40 to-primary/10" />
            )}
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3">
              <p className="text-xs font-medium text-white">{category.name}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
