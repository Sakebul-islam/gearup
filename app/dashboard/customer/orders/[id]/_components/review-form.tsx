"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormFieldError, fieldError } from "@/components/shared/form-field-error";
import { useActionToast } from "@/lib/hooks/use-action-toast";
import { cn } from "@/lib/utils";
import { createReviewAction } from "@/app/dashboard/customer/_actions/reviews";

export const ReviewForm = ({
  gearItemId,
  rentalOrderId,
  onSubmitted,
}: {
  gearItemId: string;
  rentalOrderId: string;
  onSubmitted?: () => void;
}) => {
  const [state, formAction, pending] = useActionState(
    createReviewAction.bind(null, gearItemId, rentalOrderId),
    null,
  );
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  useActionToast(state, "Review submitted! Thanks for your feedback.");

  const onSubmittedRef = useRef(onSubmitted);
  useEffect(() => {
    onSubmittedRef.current = onSubmitted;
  });

  useEffect(() => {
    if (state?.success) {
      onSubmittedRef.current?.();
    }
  }, [state]);

  const issues = state && !state.success ? state.errorDetails?.issues : undefined;

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="rating-picker">Rating</Label>
        <div
          id="rating-picker"
          className="flex items-center gap-1"
          onMouseLeave={() => setHoverRating(0)}
        >
          {[1, 2, 3, 4, 5].map((value) => {
            const active = (hoverRating || rating) >= value;
            return (
              <button
                key={value}
                type="button"
                aria-label={`${value} star${value === 1 ? "" : "s"}`}
                aria-pressed={rating === value}
                className="p-0.5"
                onMouseEnter={() => setHoverRating(value)}
                onClick={() => setRating(value)}
              >
                <HugeiconsIcon
                  icon={StarIcon}
                  size={24}
                  className={cn(
                    "transition-colors",
                    active ? "text-amber-500" : "text-muted-foreground/40",
                  )}
                />
              </button>
            );
          })}
        </div>
        <input type="hidden" name="rating" value={rating || ""} />
        <FormFieldError message={fieldError(issues, "rating")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="comment">Comment (optional)</Label>
        <Textarea
          id="comment"
          name="comment"
          maxLength={1000}
          rows={4}
          placeholder="How was the gear? Anything other renters should know?"
        />
        <FormFieldError message={fieldError(issues, "comment")} />
      </div>

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Submitting..." : "Submit Review"}
      </Button>
    </form>
  );
};
