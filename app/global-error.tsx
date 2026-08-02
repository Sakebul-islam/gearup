"use client";

import { useEffect } from "react";

const GlobalError = ({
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
    <html lang="en">
      <body className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center font-sans">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold">Something went wrong</h1>
          <p className="text-sm text-gray-500">
            The app failed to load. Please try again.
          </p>
        </div>
        <button
          type="button"
          onClick={() => unstable_retry()}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
        >
          Try again
        </button>
      </body>
    </html>
  );
};

export default GlobalError;
