import { FeaturedGearSkeleton } from "./_components/featured-gear-skeleton";

const HomeLoading = () => {
  return (
    <div>
      <section className="border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="space-y-6">
            <div className="h-6 w-52 animate-pulse rounded-full bg-muted" />
            <div className="space-y-3">
              <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
              <div className="h-10 w-3/4 animate-pulse rounded-md bg-muted" />
            </div>
            <div className="h-16 w-full max-w-xl animate-pulse rounded-md bg-muted" />
            <div className="flex gap-3">
              <div className="h-11 w-36 animate-pulse rounded-full bg-muted" />
              <div className="h-11 w-40 animate-pulse rounded-full bg-muted" />
            </div>
          </div>
          <div className="mx-auto grid w-full max-w-sm grid-cols-2 gap-4 sm:max-w-md">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="aspect-square animate-pulse rounded-3xl bg-muted" />
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 space-y-2">
          <div className="h-7 w-48 animate-pulse rounded-md bg-muted" />
          <div className="h-4 w-64 animate-pulse rounded-md bg-muted" />
        </div>
        <FeaturedGearSkeleton />
      </section>
    </div>
  );
};

export default HomeLoading;
