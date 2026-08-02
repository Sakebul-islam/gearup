

import { createValidator, type Issue } from "@/lib/validation";

export type GearFormValues = {
  name: string;
  description: string;
  brand: string;
  pricePerDay: number;
  stock: number;
  isAvailable: boolean;
  imageUrl?: string;
  images: string[];
  categoryId: string;
};

const MAX_GALLERY_IMAGES = 8;

const parseGalleryImages = (formData: FormData, fail: (path: string, message: string) => void): string[] => {
  const raw = (formData.get("images") as string | null) ?? "";
  const urls = raw
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (urls.length > MAX_GALLERY_IMAGES) {
    fail("images", `images must contain at most ${MAX_GALLERY_IMAGES} URLs`);
    return [];
  }

  const valid: string[] = [];
  urls.forEach((url, index) => {
    try {
      new URL(url);
      valid.push(url);
    } catch {
      fail(`images[${index}]`, `Line ${index + 1} must be a valid url`);
    }
  });
  return valid;
};

export const parseGearForm = (formData: FormData): { values?: GearFormValues; issues: Issue[] } => {
  const v = createValidator();
  const name = v.requiredString(formData, "name", { min: 2, max: 255 });
  const description = v.requiredString(formData, "description", { min: 10, max: 5000 });
  const brand = v.requiredString(formData, "brand", { min: 1, max: 255 });
  const pricePerDay = v.requiredNumber(formData, "pricePerDay", { min: 0.01 });
  const stock = v.requiredNumber(formData, "stock", { min: 0, integer: true });
  const isAvailable = v.requiredBoolean(formData, "isAvailable");
  const imageUrl = v.optionalUrl(formData, "imageUrl");
  const images = parseGalleryImages(formData, v.fail);
  const categoryId = v.uuid(formData, "categoryId");

  if (!v.isValid()) return { issues: v.issues };

  return {
    issues: [],
    values: {
      name: name!,
      description: description!,
      brand: brand!,
      pricePerDay: pricePerDay!,
      stock: stock!,
      isAvailable: isAvailable!,
      imageUrl,
      images,
      categoryId: categoryId!,
    },
  };
};
