"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { Delete02Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { deleteGearAction } from "../../_actions/gear";

export function DeleteGearButton({
  gearId,
  gearName,
  redirectTo,
}: {
  gearId: string;
  gearName: string;
  /** When provided, navigate here after a successful delete (used from the edit page). */
  redirectTo?: string;
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteGearAction(gearId);
      if (!result?.success) {
        // Expected/normal case: backend refuses to delete gear that already
        // has order history. Surface it as a toast, not a bug.
        toast.error(result?.message ?? "Something went wrong. Please try again.");
        setOpen(false);
        return;
      }
      toast.success("Gear deleted");
      setOpen(false);
      if (redirectTo) router.push(redirectTo);
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive" size="sm">
          <HugeiconsIcon icon={Delete02Icon} size={14} />
          Delete
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete {gearName}?</DialogTitle>
          <DialogDescription>
            This permanently removes this gear item from your inventory. This action cannot be
            undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={pending}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={pending}>
            {pending ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
