import { apiFetch } from "@/lib/api";
import { Alert, AlertDescription } from "@/components/ui/alert";
import type { Category } from "@/lib/types";
import { GearForm } from "../_components/gear-form";

const NewGearPage = async () => {
  const result = await apiFetch<Category[]>("/api/categories", { cache: "no-store" });
  const categories = result.success ? result.data : [];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Add Gear</h1>
        <p className="text-sm text-muted-foreground">List a new item for customers to rent.</p>
      </div>

      {!result.success && (
        <Alert variant="destructive">
          <AlertDescription>Could not load categories: {result.message}</AlertDescription>
        </Alert>
      )}

      <GearForm categories={categories} />
    </div>
  );
};

export default NewGearPage;
