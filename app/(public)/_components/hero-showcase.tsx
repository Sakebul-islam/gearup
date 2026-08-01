import Image from "next/image";
import { apiFetch } from "@/lib/api";
import type { Category } from "@/lib/types";

// Real photographs (Wikimedia Commons, verified CC-licensed/public-domain),
// not backend placeholder blocks and not illustrations. Attribution is
// required by their licenses — see the credit line rendered below the grid.
const CATEGORY_PHOTO: Record<
  string,
  { src: string; credit: string; creditHref: string }
> = {
  Camping: {
    src: "https://upload.wikimedia.org/wikipedia/commons/1/18/Wing_Mountain_Camping_Area_FR_222_%2836633028470%29.jpg",
    credit: "USDA Forest Service, Public Domain",
    creditHref: "https://commons.wikimedia.org/wiki/File:Wing_Mountain_Camping_Area_FR_222_(36633028470).jpg",
  },
  Cycling: {
    src: "https://upload.wikimedia.org/wikipedia/commons/1/17/Mountain_bike_in_downhill_race.jpg",
    credit: "Paul Jerry, CC BY 2.0",
    creditHref: "https://commons.wikimedia.org/wiki/File:Mountain_bike_in_downhill_race.jpg",
  },
  "Water Sports": {
    src: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Livery_Kayaks_James_River_State_Park_%2814691098605%29.jpg",
    credit: "Virginia State Parks, CC BY 2.0",
    creditHref: "https://commons.wikimedia.org/wiki/File:Livery_Kayaks_James_River_State_Park_(14691098605).jpg",
  },
  "Winter Sports": {
    src: "https://upload.wikimedia.org/wikipedia/commons/1/16/Snowboarding.jpg",
    credit: "Ripley119, CC BY-SA 3.0",
    creditHref: "https://commons.wikimedia.org/wiki/File:Snowboarding.jpg",
  },
};

async function getCategories(): Promise<Category[]> {
  const result = await apiFetch<Category[]>("/api/categories", {
    next: { revalidate: 300 },
  });
  return result.success ? result.data : [];
}

export async function HeroShowcase() {
  const categories = await getCategories();
  const items = categories.slice(0, 4).filter((category) => CATEGORY_PHOTO[category.name]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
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
      <p className="text-center text-[11px] text-muted-foreground">
        Photos:{" "}
        {items.map((category, index) => {
          const photo = CATEGORY_PHOTO[category.name]!;
          return (
            <span key={category.id}>
              <a
                href={photo.creditHref}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-foreground"
              >
                {photo.credit}
              </a>
              {index < items.length - 1 ? " · " : ""}
            </span>
          );
        })}
      </p>
    </div>
  );
}
