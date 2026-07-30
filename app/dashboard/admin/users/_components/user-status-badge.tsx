import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { UserStatus } from "@/lib/types";

// Local badge for user active/suspended state — not shared, since no
// UserStatusBadge exists yet in components/shared/status-badge.tsx.
const STATUS_STYLES: Record<UserStatus, string> = {
  ACTIVE: "bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-400",
  SUSPENDED: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-400",
};

const STATUS_LABEL: Record<UserStatus, string> = {
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
};

export function UserStatusBadge({ status, className }: { status: UserStatus; className?: string }) {
  return <Badge className={cn(STATUS_STYLES[status], className)}>{STATUS_LABEL[status]}</Badge>;
}
