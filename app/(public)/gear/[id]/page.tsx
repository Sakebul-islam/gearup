import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { apiFetch } from "@/lib/api";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { getCurrentUser } from "@/lib/session";
import { formatCurrency } from "@/lib/format";
import type { BookedRange, GearItem, Review } from "@/lib/types";
import { GearHeroImage } from "./_components/gear-hero-image";
import { ReviewList } from "./_components/review-list";
import { RentNowSection } from "./_components/rent-now-section";

type GearDetail = GearItem & {
  reviews: Review[];
  averageRating: number;
  bookedRanges: BookedRange[];
};

const getGear = async (id: string) => {
  return apiFetch<GearDetail>(`/api/gear/${id}`, {
    next: { revalidate: 60, tags: [CACHE_TAGS.gear, CACHE_TAGS.rentals] },
  });
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> => {
  const { id } = await params;
  const result = await getGear(id);
  if (!result.success) return { title: "Gear not found — GearUp" };
  return {
    title: `${result.data.name} — GearUp`,
    description: result.data.description,
  };
};

const GearDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const [result, user] = await Promise.all([getGear(id), getCurrentUser()]);

  if (!result.success) {
    notFound();
  }

  const gear = result.data;
  const inStock = gear.isAvailable && gear.stock > 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <GearHeroImage imageUrl={gear.imageUrl} images={gear.images} name={gear.name} />

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {gear.category && <Badge variant="outline">{gear.category.name}</Badge>}
              <Badge variant={inStock ? "default" : "secondary"}>
                {inStock ? "Available" : "Unavailable"}
              </Badge>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-balance">{gear.name}</h1>
            <p className="text-sm text-muted-foreground">{gear.brand}</p>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold">{formatCurrency(gear.pricePerDay)}</span>
            <span className="text-muted-foreground">/ day</span>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            {gear.description}
          </p>

          <Separator />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Stock available
              </p>
              <p className="font-medium">
                {gear.stock} unit{gear.stock === 1 ? "" : "s"}
              </p>
            </div>
            {gear.provider && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Provided by
                </p>
                <p className="font-medium">{gear.provider.name}</p>
                <p className="truncate text-sm text-muted-foreground">{gear.provider.email}</p>
              </div>
            )}
          </div>

          <Separator />

          <RentNowSection gear={gear} user={user} />
        </div>
      </div>

      <Separator className="my-12" />

      <section className="max-w-3xl">
        <h2 className="mb-4 text-xl font-semibold">Reviews</h2>
        <ReviewList reviews={gear.reviews} averageRating={gear.averageRating} />
      </section>
    </div>
  );
};

export default GearDetailPage;
