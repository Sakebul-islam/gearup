import { notFound } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { getCurrentUser } from "@/lib/session";
import { Alert, AlertDescription } from "@/components/ui/alert";
import type { Category, GearItem } from "@/lib/types";
import { GearForm } from "../../_components/gear-form";
import { DeleteGearButton } from "../../_components/delete-gear-button";

export default async function EditGearPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [user, gearResult, categoriesResult] = await Promise.all([
    getCurrentUser(),
    apiFetch<GearItem>(`/api/gear/${id}`, { cache: "no-store" }),
    apiFetch<Category[]>("/api/categories", { cache: "no-store" }),
  ]);

  if (!gearResult.success) {
    notFound();
  }

  const gear = gearResult.data;
  const categories = categoriesResult.success ? categoriesResult.data : [];

  // Real ownership is enforced by the backend on every PUT/DELETE regardless
  // — this is just an extra safety/UX check so a provider never sees (let
  // alone submits) an edit form for gear that isn't theirs.
  if (!user || gear.providerId !== user.id) {
    return (
      <div className="mx-auto max-w-2xl">
        <Alert variant="destructive">
          <AlertDescription>
            This gear item doesn&apos;t belong to your provider account, so you can&apos;t edit it.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Edit Gear</h1>
          <p className="text-sm text-muted-foreground">Update details for {gear.name}.</p>
        </div>
        <DeleteGearButton gearId={gear.id} gearName={gear.name} redirectTo="/dashboard/provider/gear" />
      </div>

      {!categoriesResult.success && (
        <Alert variant="destructive">
          <AlertDescription>Could not load categories: {categoriesResult.message}</AlertDescription>
        </Alert>
      )}

      <GearForm categories={categories} gear={gear} />
    </div>
  );
}
