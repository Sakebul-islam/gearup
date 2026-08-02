import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";
import { formatDate } from "@/lib/format";
import type { Review } from "@/lib/types";

const StarRow = ({ rating, size = 14 }: { rating: number; size?: number }) => {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <HugeiconsIcon
          key={index}
          icon={StarIcon}
          size={size}
          className={index < Math.round(rating) ? "text-amber-500" : "text-muted-foreground/30"}
        />
      ))}
    </div>
  );
};

export const ReviewList = ({
  reviews,
  averageRating,
}: {
  reviews: Review[];
  averageRating: number;
}) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <StarRow rating={averageRating} size={18} />
        <span className="text-sm font-medium">
          {averageRating > 0 ? averageRating.toFixed(1) : "No ratings yet"}
        </span>
        <span className="text-sm text-muted-foreground">
          ({reviews.length} review{reviews.length === 1 ? "" : "s"})
        </span>
      </div>

      {reviews.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No reviews yet — be the first to rent and review this gear.
        </p>
      ) : (
        <ul className="space-y-4">
          {reviews.map((review) => (
            <li key={review.id} className="rounded-lg border border-border p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">{review.user?.name ?? "Anonymous"}</span>
                <span className="text-xs text-muted-foreground">{formatDate(review.createdAt)}</span>
              </div>
              <div className="mt-1">
                <StarRow rating={review.rating} />
              </div>
              {review.comment && (
                <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
