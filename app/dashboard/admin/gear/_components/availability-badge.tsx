import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const AvailabilityBadge = ({ isAvailable, className }: { isAvailable: boolean; className?: string }) => {
  return (
    <Badge
      className={cn(
        isAvailable
          ? "bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-400"
          : "bg-muted text-muted-foreground",
        className,
      )}
    >
      {isAvailable ? "Available" : "Unavailable"}
    </Badge>
  );
};
