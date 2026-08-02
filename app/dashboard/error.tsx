"use client";

import { useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { AlertCircleIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";

const DashboardError = ({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <HugeiconsIcon icon={AlertCircleIcon} size={28} />
      </div>
      <div className="space-y-1">
        <h1 className="text-xl font-semibold">This page hit a snag</h1>
        <p className="text-sm text-muted-foreground">
          Something went wrong loading this section of your dashboard.
        </p>
      </div>
      <Button variant="outline" onClick={() => unstable_retry()}>
        Try again
      </Button>
    </div>
  );
};

export default DashboardError;
