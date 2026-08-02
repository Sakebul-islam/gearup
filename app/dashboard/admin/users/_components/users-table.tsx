import { HugeiconsIcon } from "@hugeicons/react";
import { AlertCircleIcon, UserGroupIcon } from "@hugeicons/core-free-icons";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PaginationControls } from "@/components/shared/pagination-controls";
import { apiFetch } from "@/lib/api";
import { getCurrentUser } from "@/lib/session";
import type { User } from "@/lib/types";
import { formatDate } from "../../_lib/format";
import { RoleBadge } from "./role-badge";
import { UserStatusBadge } from "./user-status-badge";
import { ToggleUserStatusButton } from "./toggle-user-status-button";

const PAGE_SIZE = 10;

export const UsersTable = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  const params = await searchParams;
  const page = Number(params.page) > 0 ? Number(params.page) : 1;

  const query = new URLSearchParams();
  query.set("page", String(page));
  query.set("limit", String(PAGE_SIZE));
  if (params.searchTerm) query.set("searchTerm", params.searchTerm);
  if (params.role) query.set("role", params.role);
  if (params.status) query.set("status", params.status);

  const [usersResult, currentUser] = await Promise.all([
    apiFetch<User[]>(`/api/admin/users?${query.toString()}`, { cache: "no-store" }),
    getCurrentUser(),
  ]);

  if (!usersResult.success) {
    return (
      <Alert variant="destructive">
        <HugeiconsIcon icon={AlertCircleIcon} />
        <AlertTitle>Couldn&apos;t load users</AlertTitle>
        <AlertDescription>{usersResult.message}</AlertDescription>
      </Alert>
    );
  }

  const users = usersResult.data;

  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
        <HugeiconsIcon icon={UserGroupIcon} size={28} className="text-muted-foreground" />
        <div className="space-y-1">
          <p className="font-medium">No users found</p>
          <p className="text-sm text-muted-foreground">
            {params.searchTerm || params.role || params.status
              ? "Try adjusting your search or filters."
              : "No users have registered yet."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => {
              const canModify = user.role !== "ADMIN" && user.id !== currentUser?.id;
              return (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>
                    <RoleBadge role={user.role} />
                  </TableCell>
                  <TableCell>
                    <UserStatusBadge status={user.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(user.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    {canModify ? (
                      <ToggleUserStatusButton userId={user.id} currentStatus={user.status} />
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      {usersResult.meta && <PaginationControls meta={usersResult.meta} />}
    </div>
  );
};
