import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GearForm } from "./gear-form";
import { createGearAction, updateGearAction } from "../../_actions/gear";
import { parseGearForm } from "../../_lib/gear-validation";
import { validationErrorResponse } from "@/lib/validation";
import type { Category } from "@/lib/types";

vi.mock("../../_actions/gear", () => ({
  createGearAction: vi.fn(),
  updateGearAction: vi.fn(),
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

// Radix Select/Checkbox rely on pointer-capture / scrollIntoView / ResizeObserver
// APIs jsdom doesn't implement — harmless no-op polyfills, scoped to this file.
beforeAll(() => {
  Element.prototype.hasPointerCapture = Element.prototype.hasPointerCapture ?? (() => false);
  Element.prototype.setPointerCapture = Element.prototype.setPointerCapture ?? (() => {});
  Element.prototype.releasePointerCapture = Element.prototype.releasePointerCapture ?? (() => {});
  Element.prototype.scrollIntoView = Element.prototype.scrollIntoView ?? (() => {});
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

const mockedCreate = vi.mocked(createGearAction);

const categories: Category[] = [
  {
    id: "11111111-1111-1111-1111-111111111111",
    name: "Camping",
    description: null,
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z",
  },
];

/** Runs the mocked action through the *real* shared validator, so tests exercise real rules. */
function useRealValidation() {
  mockedCreate.mockImplementation(async (_prevState, formData) => {
    const { values, issues } = parseGearForm(formData);
    if (!values) return validationErrorResponse(issues);
    return { success: true, message: "Gear created", data: null };
  });
}

async function fillCommonFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Name"), "Trail Tent");
  await user.type(
    screen.getByLabelText("Description"),
    "A spacious 4-person tent, lightly used, great for weekend trips.",
  );
  await user.type(screen.getByLabelText("Brand"), "REI");

  await user.click(screen.getByRole("combobox", { name: /category/i }));
  await user.click(await screen.findByRole("option", { name: "Camping" }));
}

describe("GearForm (create mode)", () => {
  beforeEach(() => {
    mockedCreate.mockReset();
  });

  it("shows an inline error when pricePerDay is not a positive number", async () => {
    useRealValidation();
    const user = userEvent.setup();
    render(<GearForm categories={categories} />);

    await fillCommonFields(user);
    await user.type(screen.getByLabelText("Price per day ($)"), "0");
    await user.type(screen.getByLabelText("Stock (units available)"), "3");

    await user.click(screen.getByRole("button", { name: /create gear/i }));

    expect(await screen.findByText(/pricePerDay must be at least 0.01/i)).toBeInTheDocument();
  });

  it("shows an inline error when stock is negative", async () => {
    useRealValidation();
    const user = userEvent.setup();
    render(<GearForm categories={categories} />);

    await fillCommonFields(user);
    await user.type(screen.getByLabelText("Price per day ($)"), "25");
    await user.type(screen.getByLabelText("Stock (units available)"), "-1");

    await user.click(screen.getByRole("button", { name: /create gear/i }));

    expect(await screen.findByText(/stock must be at least 0/i)).toBeInTheDocument();
  });

  it("shows an inline error when stock is not an integer", async () => {
    useRealValidation();
    const user = userEvent.setup();
    render(<GearForm categories={categories} />);

    await fillCommonFields(user);
    await user.type(screen.getByLabelText("Price per day ($)"), "25");
    await user.type(screen.getByLabelText("Stock (units available)"), "1.5");

    await user.click(screen.getByRole("button", { name: /create gear/i }));

    expect(await screen.findByText(/stock must be an integer/i)).toBeInTheDocument();
  });

  it("calls the create action with the entered values on a valid submission", async () => {
    mockedCreate.mockResolvedValue({ success: true, message: "Gear created", data: null });
    const user = userEvent.setup();
    render(<GearForm categories={categories} />);

    await fillCommonFields(user);
    await user.type(screen.getByLabelText("Price per day ($)"), "25");
    await user.type(screen.getByLabelText("Stock (units available)"), "3");

    await user.click(screen.getByRole("button", { name: /create gear/i }));

    await waitFor(() => expect(mockedCreate).toHaveBeenCalledTimes(1));

    const submittedFormData = mockedCreate.mock.calls[0]![1] as FormData;
    expect(submittedFormData.get("name")).toBe("Trail Tent");
    expect(submittedFormData.get("brand")).toBe("REI");
    expect(submittedFormData.get("pricePerDay")).toBe("25");
    expect(submittedFormData.get("stock")).toBe("3");
    expect(submittedFormData.get("categoryId")).toBe("11111111-1111-1111-1111-111111111111");
    // The "Available for rent" checkbox defaults to checked in create mode.
    expect(submittedFormData.get("isAvailable")).toBe("on");
  });
});

describe("GearForm (edit mode)", () => {
  const mockedUpdate = vi.mocked(updateGearAction);

  const existingGear = {
    id: "22222222-2222-2222-2222-222222222222",
    name: "Trail Tent",
    description: "A spacious 4-person tent.",
    brand: "REI",
    pricePerDay: 25,
    stock: 3,
    isAvailable: true,
    imageUrl: null,
    images: [],
    categoryId: categories[0]!.id,
    providerId: "provider-1",
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z",
  };

  beforeEach(() => {
    mockedUpdate.mockReset();
    mockedUpdate.mockResolvedValue({ success: true, message: "Updated", data: null });
  });

  it("pre-fills fields from the given gear item", () => {
    render(<GearForm categories={categories} gear={existingGear} />);

    expect(screen.getByLabelText("Name")).toHaveValue("Trail Tent");
    expect(screen.getByLabelText("Price per day ($)")).toHaveValue(25);
    expect(screen.getByLabelText("Stock (units available)")).toHaveValue(3);
    expect(screen.getByRole("button", { name: /save changes/i })).toBeInTheDocument();
  });

  it("submits via updateGearAction bound to the gear's id", async () => {
    const user = userEvent.setup();
    render(<GearForm categories={categories} gear={existingGear} />);

    await user.click(screen.getByRole("button", { name: /save changes/i }));

    await waitFor(() => expect(mockedUpdate).toHaveBeenCalledTimes(1));
    const [gearId, , formData] = mockedUpdate.mock.calls[0]!;
    expect(gearId).toBe(existingGear.id);
    expect((formData as FormData).get("name")).toBe("Trail Tent");
  });
});
