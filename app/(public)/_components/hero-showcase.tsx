import Image from "next/image";
import { apiFetch } from "@/lib/api";
import type { Category, GearItem } from "@/lib/types";

// Real, currently-listed gear — one representative item per category — so
// the hero shows actual inventory instead of generic decorative icons.
async function getShowcaseItems(): Promise<{ category: Category; gear: GearItem }[]> {
  const categoriesResult = await apiFetch<Category[]>("/api/categories", {
    next: { revalidate: 300 },
  });
  if (!categoriesResult.success) return [];

  const perCategory = await Promise.all(
    categoriesResult.data.slice(0, 4).map(async (category) => {
      const result = await apiFetch<GearItem[]>(
        `/api/gear?categoryId=${category.id}&limit=1&availability=true&sortBy=createdAt&sortOrder=desc`,
        { next: { revalidate: 300 } },
      );
      const gear = result.success ? result.data[0] : undefined;
      return gear ? { category, gear } : null;
    }),
  );

  return perCategory.filter((item) => item !== null);
}

export async function HeroShowcase() {
  const items = await getShowcaseItems();

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="relative mx-auto grid w-full max-w-sm grid-cols-2 gap-4 sm:max-w-md">
      {items.map(({ category, gear }, index) => (
        <div
          key={category.id}
          className="group relative aspect-square overflow-hidden rounded-3xl bg-muted"
          style={{ transform: index % 2 === 0 ? "translateY(-0.5rem)" : "translateY(0.5rem)" }}
        >
          {gear.imageUrl ? (
            <Image
              src={gear.imageUrl}
              alt={gear.name}
              fill
              sizes="(min-width: 640px) 220px, 45vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : null}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
            <p className="text-xs font-medium text-white">{category.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
