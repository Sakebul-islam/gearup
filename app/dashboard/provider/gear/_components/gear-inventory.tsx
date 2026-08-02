import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { Package01Icon, PencilEdit01Icon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PaginationControls } from "@/components/shared/pagination-controls";
import { formatCurrency } from "@/lib/format";
import { getMyGear } from "../../_lib/gear";
import { DeleteGearButton } from "./delete-gear-button";

export const GearInventory = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) => {
  const params = await searchParams;
  const page = params.page ? Number(params.page) : undefined;
  const { gear, meta, error } = await getMyGear({ page });

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (gear.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-16 text-center">
        <HugeiconsIcon icon={Package01Icon} size={28} className="text-muted-foreground" />
        <div className="space-y-1">
          <p className="font-medium">No gear listed yet</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Add your first item to start renting it out.
          </p>
        </div>
        <Button asChild size="sm">
          <Link href="/dashboard/provider/gear/new">
            <HugeiconsIcon icon={PlusSignIcon} size={16} />
            Add Gear
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Gear</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Price/day</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {gear.map((item) => {
            const inStock = item.isAvailable && item.stock > 0;
            return (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-md bg-muted">
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                          <HugeiconsIcon icon={Package01Icon} size={16} />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{item.brand}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{item.category?.name ?? "—"}</TableCell>
                <TableCell>{formatCurrency(item.pricePerDay)}</TableCell>
                <TableCell>{item.stock}</TableCell>
                <TableCell>
                  <Badge variant={inStock ? "default" : "secondary"}>
                    {inStock ? "Available" : "Unavailable"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/dashboard/provider/gear/${item.id}/edit`}>
                        <HugeiconsIcon icon={PencilEdit01Icon} size={14} />
                        Edit
                      </Link>
                    </Button>
                    <DeleteGearButton gearId={item.id} gearName={item.name} />
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      {meta && (
        <div className="border-t border-border p-3">
          <PaginationControls meta={meta} />
        </div>
      )}
    </div>
  );
};
