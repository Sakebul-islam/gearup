export const HeroShowcaseSkeleton = () => {
  return (
    <div className="relative mx-auto grid w-full max-w-sm grid-cols-2 gap-4 sm:max-w-md">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="aspect-square animate-pulse rounded-3xl bg-muted"
          style={{ transform: index % 2 === 0 ? "translateY(-0.5rem)" : "translateY(0.5rem)" }}
        />
      ))}
    </div>
  );
};
