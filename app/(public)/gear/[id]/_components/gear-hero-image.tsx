"use client";

import { useState } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { PackageIcon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";

export const GearHeroImage = ({
  imageUrl,
  images,
  name,
}: {
  imageUrl: string | null;
  images: string[];
  name: string;
}) => {
  const gallery = Array.from(new Set([imageUrl, ...images].filter((src): src is string => !!src)));
  const [active, setActive] = useState(0);
  const current = gallery[active];

  return (
    <div className="space-y-3">
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-muted lg:aspect-square">
        {current ? (
          <Image
            src={current}
            alt={name}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <HugeiconsIcon icon={PackageIcon} size={64} />
          </div>
        )}
      </div>

      {gallery.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {gallery.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show image ${index + 1} of ${gallery.length}`}
              className={cn(
                "relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted ring-2 ring-transparent transition",
                index === active && "ring-primary",
              )}
            >
              <Image src={src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
