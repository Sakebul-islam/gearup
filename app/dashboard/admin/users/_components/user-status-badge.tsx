import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { UserStatus } from "@/lib/types";

const STATUS_STYLES: Record<UserStatus, string> = {
  ACTIVE: "bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-400",
  SUSPENDED: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-400",
};

const STATUS_LABEL: Record<UserStatus, string> = {
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
};

export const UserStatusBadge = ({ status, className }: { status: UserStatus; className?: string }) => {
  return <Badge className={cn(STATUS_STYLES[status], className)}>{STATUS_LABEL[status]}</Badge>;
};
