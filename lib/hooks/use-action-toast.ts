"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import type { ActionState } from "@/lib/types";

/** Fires a toast whenever a useActionState-driven Server Action resolves. */
export function useActionToast(state: ActionState, successMessage?: string) {
  const lastState = useRef<ActionState>(null);

  useEffect(() => {
    if (!state || state === lastState.current) return;
    lastState.current = state;

    if (state.success) {
      if (successMessage) toast.success(successMessage);
    } else {
      toast.error(state.message || "Something went wrong. Please try again.");
    }
  }, [state, successMessage]);
}
