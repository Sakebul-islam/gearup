import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { PackageIcon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";
import type { GearItem } from "@/lib/types";

export const GearCard = ({ gear }: { gear: GearItem }) => {
  const inStock = gear.isAvailable && gear.stock > 0;

  return (
    <Link href={`/gear/${gear.id}`} className="group block h-full">
      <Card className="h-full py-0 transition-shadow hover:shadow-lg">
        <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
          {gear.imageUrl ? (
            <Image
              src={gear.imageUrl}
              alt={gear.name}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <HugeiconsIcon icon={PackageIcon} size={40} />
            </div>
          )}
          <Badge
            variant={inStock ? "default" : "secondary"}
            className="absolute right-2 top-2 bg-background/90 text-foreground shadow-sm"
          >
            {inStock ? "Available" : "Unavailable"}
          </Badge>
        </div>
        <CardContent className="space-y-1.5 py-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 font-medium">{gear.name}</h3>
          </div>
          <p className="text-sm text-muted-foreground">{gear.brand}</p>
          <div className="flex items-center justify-between pt-1">
            <span className="text-sm font-semibold">
              {formatCurrency(gear.pricePerDay)}
              <span className="font-normal text-muted-foreground">/day</span>
            </span>
            {gear.category && (
              <Badge variant="outline" className="max-w-32 truncate">
                {gear.category.name}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
