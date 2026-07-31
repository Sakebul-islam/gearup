import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  MountainIcon,
  Bicycle01Icon,
  SurfboardIcon,
  Backpack01Icon,
  SecurityCheckIcon,
  CreditCardIcon,
  Store01Icon,
} from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { FeaturedGear } from "./_components/featured-gear";
import { FeaturedGearSkeleton } from "./_components/featured-gear-skeleton";

export const metadata: Metadata = {
  title: "GearUp — Rent Sports & Outdoor Gear Instantly",
};

const VALUE_PROPS = [
  {
    icon: SecurityCheckIcon,
    title: "Verified providers",
    description: "Every listing comes from a vetted local provider, so you know what you're getting.",
  },
  {
    icon: CreditCardIcon,
    title: "Secure checkout",
    description: "Book and pay online with confidence — no cash, no hassle, fully tracked.",
  },
  {
    icon: Store01Icon,
    title: "List your own gear",
    description: "Sitting idle in the garage? List it as a provider and start earning from it.",
  },
];

const DECOR_ICONS = [MountainIcon, Bicycle01Icon, SurfboardIcon, Backpack01Icon];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              Sports & outdoor gear, on demand
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Gear up for your next adventure, without buying it all.
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground text-pretty">
              GearUp connects you with local providers renting out quality sports and
              outdoor equipment — from camping tents to bikes and cameras. Browse, book,
              and go.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/gear">
                  Browse Gear
                  <HugeiconsIcon icon={ArrowRight01Icon} size={16} data-icon="inline-end" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/auth/register">Register</Link>
              </Button>
            </div>
          </div>

          <div className="relative mx-auto grid w-full max-w-sm grid-cols-2 gap-4 sm:max-w-md">
            {DECOR_ICONS.map((icon, index) => (
              <div
                key={index}
                className="flex aspect-square items-center justify-center rounded-3xl bg-primary/10 text-primary"
                style={{ transform: index % 2 === 0 ? "translateY(-0.5rem)" : "translateY(0.5rem)" }}
              >
                <HugeiconsIcon icon={icon} size={48} strokeWidth={1.5} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {VALUE_PROPS.map((item) => (
            <div key={item.title} className="space-y-2">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <HugeiconsIcon icon={item.icon} size={20} />
              </div>
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured gear */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Featured Gear</h2>
            <p className="text-sm text-muted-foreground">Freshly listed equipment ready to rent.</p>
          </div>
          <Link
            href="/gear"
            className="hidden shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline sm:flex"
          >
            View All Gear
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
          </Link>
        </div>
        <Suspense fallback={<FeaturedGearSkeleton />}>
          <FeaturedGear />
        </Suspense>
        <div className="mt-8 flex justify-center">
          <Button asChild variant="outline">
            <Link href="/gear">
              View All Gear
              <HugeiconsIcon icon={ArrowRight01Icon} size={16} data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-border bg-muted/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Ready to gear up?
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Create a free account to start renting gear in minutes, or list your own
            equipment and start earning.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/auth/register">Get Started</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/gear">Browse Gear</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
