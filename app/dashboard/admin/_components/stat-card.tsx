import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const StatCard = ({
  label,
  value,
  icon,
  iconClassName,
  hint,
}: {
  label: string;
  value: string | number;
  icon: IconSvgElement;
  iconClassName?: string;
  hint?: string;
}) => {
  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold">{value}</p>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary",
            iconClassName,
          )}
        >
          <HugeiconsIcon icon={icon} size={18} />
        </div>
      </CardContent>
    </Card>
  );
};
