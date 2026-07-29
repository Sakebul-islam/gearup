import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { PackageIcon } from "@hugeicons/core-free-icons";

export function GearHeroImage({ imageUrl, name }: { imageUrl: string | null; name: string }) {
  return (
    <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-muted lg:aspect-square">
      {imageUrl ? (
        <Image
          src={imageUrl}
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
  );
}
