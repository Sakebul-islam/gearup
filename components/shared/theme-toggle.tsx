"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { HugeiconsIcon } from "@hugeicons/react";
import { Sun01Icon, Moon02Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  // `resolvedTheme` is the actual applied theme — it resolves "system" down
  // to "light"/"dark" based on the OS preference, which is what the initial
  // click should flip away from. After that, next-themes stores an explicit
  // light/dark choice (no more "system" tracking, by design).
  const { resolvedTheme, setTheme } = useTheme();

  // Avoid a hydration mismatch: resolvedTheme is undefined until mounted
  // client-side. useSyncExternalStore (rather than an effect + setState) is
  // React's recommended way to read this kind of client-only value.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {mounted ? (
        <HugeiconsIcon icon={isDark ? Moon02Icon : Sun01Icon} size={18} />
      ) : (
        <span className="size-4.5" />
      )}
    </Button>
  );
}
