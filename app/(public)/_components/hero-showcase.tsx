import Image from "next/image";
import { apiFetch } from "@/lib/api";
import type { Category } from "@/lib/types";

const CATEGORY_PHOTO: Record<string, { src: string; credit: string }> = {
  Camping: {
    src: "/images/categories/camping.jpg",
    credit: "Photo: USDA Forest Service (Public Domain)",
  },
  Cycling: {
    src: "/images/categories/cycling.jpg",
    credit: "Photo: Paul Jerry (CC BY 2.0)",
  },
  "Water Sports": {
    src: "/images/categories/water-sports.jpg",
    credit: "Photo: Virginia State Parks (CC BY 2.0)",
  },
  "Winter Sports": {
    src: "/images/categories/winter-sports.jpg",
    credit: "Photo: Ripley119 (CC BY-SA 3.0)",
  },
};

const getCategories = async (): Promise<Category[]> => {
  const result = await apiFetch<Category[]>("/api/categories", {
    next: { revalidate: 300 },
  });
  return result.success ? result.data : [];
};

export const HeroShowcase = async () => {
  const categories = await getCategories();
  const items = categories.slice(0, 4).filter((category) => CATEGORY_PHOTO[category.name]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="relative mx-auto grid w-full max-w-sm grid-cols-2 gap-4 sm:max-w-md">
      {items.map((category, index) => {
        const photo = CATEGORY_PHOTO[category.name]!;
        return (
          <div
            key={category.id}
            className="group relative aspect-square overflow-hidden rounded-3xl bg-muted"
            style={{ transform: index % 2 === 0 ? "translateY(-0.5rem)" : "translateY(0.5rem)" }}
          >
            <Image
              src={photo.src}
              alt={category.name}
              title={photo.credit}
              fill
              sizes="(min-width: 640px) 220px, 45vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3">
              <p className="text-xs font-medium text-white">{category.name}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
