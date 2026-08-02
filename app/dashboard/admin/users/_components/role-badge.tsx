import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/types";

const ROLE_STYLES: Record<Role, string> = {
  ADMIN: "bg-purple-100 text-purple-800 dark:bg-purple-500/15 dark:text-purple-400",
  PROVIDER: "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-400",
  CUSTOMER: "bg-muted text-muted-foreground",
};

const ROLE_LABEL: Record<Role, string> = {
  ADMIN: "Admin",
  PROVIDER: "Provider",
  CUSTOMER: "Customer",
};

export const RoleBadge = ({ role, className }: { role: Role; className?: string }) => {
  return <Badge className={cn(ROLE_STYLES[role], className)}>{ROLE_LABEL[role]}</Badge>;
};
