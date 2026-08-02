"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ReviewForm } from "./review-form";

export const ReviewDialog = ({
  gearItemId,
  gearItemName,
  rentalOrderId,
}: {
  gearItemId: string;
  gearItemName: string;
  rentalOrderId: string;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <HugeiconsIcon icon={StarIcon} size={14} />
          Leave a Review
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Review {gearItemName}</DialogTitle>
          <DialogDescription>
            Share your experience to help other renters make the right call.
          </DialogDescription>
        </DialogHeader>
        <ReviewForm
          gearItemId={gearItemId}
          rentalOrderId={rentalOrderId}
          onSubmitted={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
};
