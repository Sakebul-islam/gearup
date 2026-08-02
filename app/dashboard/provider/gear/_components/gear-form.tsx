"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ImageAdd02Icon, ImageNotFound01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormFieldError, fieldError } from "@/components/shared/form-field-error";
import { useActionToast } from "@/lib/hooks/use-action-toast";
import type { ActionState, Category, GearItem } from "@/lib/types";
import { createGearAction, updateGearAction } from "../../_actions/gear";

function looksLikeImageUrl(value: string): boolean {
  if (!value.trim()) return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function GearForm({
  categories,
  gear,
}: {
  categories: Category[];
  /** When provided, the form runs in edit mode against this gear item. */
  gear?: GearItem;
}) {
  const action = gear ? updateGearAction.bind(null, gear.id) : createGearAction;
  const [state, formAction, pending] = useActionState<ActionState, FormData>(action, null);

  // On a successful submit the server action redirects before ever resolving
  // back to this component, so `state` only ever settles on the error path.
  useActionToast(state);

  const issues = state && !state.success ? state.errorDetails?.issues : undefined;

  const [imageUrl, setImageUrl] = useState(gear?.imageUrl ?? "");
  const [imageFailed, setImageFailed] = useState(false);
  const showPreview = looksLikeImageUrl(imageUrl) && !imageFailed;

  const [imagesText, setImagesText] = useState((gear?.images ?? []).join("\n"));
  const galleryPreview = imagesText
    .split("\n")
    .map((line) => line.trim())
    .filter(looksLikeImageUrl);

  return (
    // All validation feedback flows through the server action + FormFieldError
    // (mirroring the backend's own rules), so native browser validation
    // bubbles are turned off to avoid a second, inconsistent error UI.
    <form action={formAction} noValidate className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          defaultValue={gear?.name}
          placeholder="e.g. Trek Marlin 7 Mountain Bike"
          aria-invalid={!!fieldError(issues, "name")}
        />
        <FormFieldError message={fieldError(issues, "name")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          rows={5}
          defaultValue={gear?.description}
          placeholder="Describe the gear's condition, size, and what's included..."
          aria-invalid={!!fieldError(issues, "description")}
        />
        <FormFieldError message={fieldError(issues, "description")} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="brand">Brand</Label>
          <Input
            id="brand"
            name="brand"
            defaultValue={gear?.brand}
            placeholder="e.g. Trek"
            aria-invalid={!!fieldError(issues, "brand")}
          />
          <FormFieldError message={fieldError(issues, "brand")} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="categoryId">Category</Label>
          <Select name="categoryId" defaultValue={gear?.categoryId}>
            <SelectTrigger
              id="categoryId"
              className="w-full"
              aria-invalid={!!fieldError(issues, "categoryId")}
            >
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormFieldError message={fieldError(issues, "categoryId")} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="pricePerDay">Price per day ($)</Label>
          <Input
            id="pricePerDay"
            name="pricePerDay"
            type="number"
            step="0.01"
            min="0.01"
            defaultValue={gear?.pricePerDay}
            placeholder="25.00"
            aria-invalid={!!fieldError(issues, "pricePerDay")}
          />
          <FormFieldError message={fieldError(issues, "pricePerDay")} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="stock">Stock (units available)</Label>
          <Input
            id="stock"
            name="stock"
            type="number"
            step="1"
            min="0"
            defaultValue={gear?.stock}
            placeholder="1"
            aria-invalid={!!fieldError(issues, "stock")}
          />
          <FormFieldError message={fieldError(issues, "stock")} />
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <Checkbox id="isAvailable" name="isAvailable" defaultChecked={gear ? gear.isAvailable : true} />
          <Label htmlFor="isAvailable">Available for rent</Label>
        </div>
        <FormFieldError message={fieldError(issues, "isAvailable")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="imageUrl">Image URL (optional)</Label>
        <Input
          id="imageUrl"
          name="imageUrl"
          type="url"
          value={imageUrl}
          onChange={(event) => {
            setImageUrl(event.target.value);
            setImageFailed(false);
          }}
          placeholder="https://example.com/gear-photo.jpg"
          aria-invalid={!!fieldError(issues, "imageUrl")}
        />
        <FormFieldError message={fieldError(issues, "imageUrl")} />
        <div className="mt-2 flex size-32 items-center justify-center overflow-hidden rounded-md border border-dashed border-border bg-muted">
          {showPreview ? (
            <div className="relative size-full">
              <Image
                src={imageUrl}
                alt="Gear preview"
                fill
                sizes="128px"
                className="object-cover"
                onError={() => setImageFailed(true)}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1 text-muted-foreground">
              <HugeiconsIcon icon={imageFailed ? ImageNotFound01Icon : ImageAdd02Icon} size={20} />
              <span className="text-[10px]">{imageFailed ? "Couldn't load image" : "Preview"}</span>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="images">Gallery images (optional)</Label>
        <Textarea
          id="images"
          name="images"
          rows={3}
          value={imagesText}
          onChange={(event) => setImagesText(event.target.value)}
          placeholder={"One image URL per line, up to 8\nhttps://example.com/photo-2.jpg\nhttps://example.com/photo-3.jpg"}
          aria-invalid={!!fieldError(issues, "images")}
        />
        <FormFieldError message={fieldError(issues, "images")} />
        {galleryPreview.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {galleryPreview.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="relative size-16 shrink-0 overflow-hidden rounded-md border border-border bg-muted"
              >
                <Image src={src} alt="" fill sizes="64px" className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? (gear ? "Saving..." : "Creating...") : gear ? "Save Changes" : "Create Gear"}
      </Button>
    </form>
  );
}
