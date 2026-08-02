"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { updateUserStatusAction } from "../../_actions/users";
import type { UserStatus } from "@/lib/types";

export const ToggleUserStatusButton = ({
  userId,
  currentStatus,
}: {
  userId: string;
  currentStatus: UserStatus;
}) => {
  const [pending, startTransition] = useTransition();
  const nextStatus: UserStatus = currentStatus === "ACTIVE" ? "SUSPENDED" : "ACTIVE";

  return (
    <Button
      size="sm"
      variant={currentStatus === "ACTIVE" ? "destructive" : "outline"}
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          const result = await updateUserStatusAction(userId, nextStatus);
          if (!result?.success) {
            toast.error(result?.message ?? "Something went wrong. Please try again.");
          } else {
            toast.success(nextStatus === "SUSPENDED" ? "User suspended" : "User activated");
          }
        })
      }
    >
      {pending ? "Updating..." : nextStatus === "SUSPENDED" ? "Suspend" : "Activate"}
    </Button>
  );
};
