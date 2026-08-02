import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { AlertCircleIcon, Package01Icon, ImageNotFound01Icon } from "@hugeicons/core-free-icons";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PaginationControls } from "@/components/shared/pagination-controls";
import { apiFetch } from "@/lib/api";
import type { GearItem } from "@/lib/types";
import { formatCurrency } from "../../_lib/format";
import { AvailabilityBadge } from "./availability-badge";

const PAGE_SIZE = 10;

export const GearTable = async ({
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
  if (params.categoryId) query.set("categoryId", params.categoryId);
  if (params.availability) query.set("availability", params.availability);

  const result = await apiFetch<GearItem[]>(`/api/admin/gear?${query.toString()}`, {
    cache: "no-store",
  });

  if (!result.success) {
    return (
      <Alert variant="destructive">
        <HugeiconsIcon icon={AlertCircleIcon} />
        <AlertTitle>Couldn&apos;t load gear</AlertTitle>
        <AlertDescription>{result.message}</AlertDescription>
      </Alert>
    );
  }

  const gear = result.data;

  if (gear.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
        <HugeiconsIcon icon={Package01Icon} size={28} className="text-muted-foreground" />
        <div className="space-y-1">
          <p className="font-medium">No gear found</p>
          <p className="text-sm text-muted-foreground">
            {params.searchTerm || params.categoryId || params.availability
              ? "Try adjusting your search or filters."
              : "Gear listed by providers will show up here."}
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
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Brand</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Provider</TableHead>
              <TableHead>Price/Day</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Availability</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {gear.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={40}
                      height={40}
                      className="size-10 rounded-md object-cover"
                    />
                  ) : (
                    <div className="flex size-10 items-center justify-center rounded-md bg-muted text-muted-foreground">
                      <HugeiconsIcon icon={ImageNotFound01Icon} size={16} />
                    </div>
                  )}
                </TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="text-muted-foreground">{item.brand}</TableCell>
                <TableCell className="text-muted-foreground">{item.category?.name ?? "—"}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm">{item.provider?.name ?? "—"}</span>
                    <span className="text-xs text-muted-foreground">{item.provider?.email ?? ""}</span>
                  </div>
                </TableCell>
                <TableCell>{formatCurrency(item.pricePerDay)}</TableCell>
                <TableCell>{item.stock}</TableCell>
                <TableCell>
                  <AvailabilityBadge isAvailable={item.isAvailable} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {result.meta && <PaginationControls meta={result.meta} />}
    </div>
  );
};
