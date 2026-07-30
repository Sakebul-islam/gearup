import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ReviewForm } from "./review-form";
import { createReviewAction } from "@/app/dashboard/customer/_actions/reviews";

vi.mock("@/app/dashboard/customer/_actions/reviews", () => ({
  createReviewAction: vi.fn(),
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

const mockedCreateReviewAction = vi.mocked(createReviewAction);

describe("ReviewForm", () => {
  beforeEach(() => {
    mockedCreateReviewAction.mockReset();
  });

  it("shows an inline error when the rating is missing", async () => {
    const user = userEvent.setup();
    mockedCreateReviewAction.mockResolvedValue({
      success: false,
      message: "Validation failed",
      errorDetails: {
        name: "ValidationError",
        issues: [{ path: "rating", message: "rating is required" }],
      },
    });

    render(<ReviewForm gearItemId="gear-1" rentalOrderId="order-1" />);

    await user.click(screen.getByRole("button", { name: /submit review/i }));

    expect(await screen.findByText("rating is required")).toBeInTheDocument();
    expect(mockedCreateReviewAction).toHaveBeenCalledTimes(1);
    const [gearItemId, rentalOrderId, , formData] = mockedCreateReviewAction.mock.calls[0];
    expect(gearItemId).toBe("gear-1");
    expect(rentalOrderId).toBe("order-1");
    expect((formData as FormData).get("rating")).toBe("");
  });

  it("calls the action with the selected rating on a valid submission", async () => {
    const user = userEvent.setup();
    const onSubmitted = vi.fn();
    mockedCreateReviewAction.mockResolvedValue({
      success: true,
      message: "Review submitted",
      data: { id: "review-1" },
    });

    render(<ReviewForm gearItemId="gear-1" rentalOrderId="order-1" onSubmitted={onSubmitted} />);

    await user.click(screen.getByRole("button", { name: "5 stars" }));
    await user.click(screen.getByRole("button", { name: /submit review/i }));

    await waitFor(() => expect(mockedCreateReviewAction).toHaveBeenCalledTimes(1));
    const [, , , formData] = mockedCreateReviewAction.mock.calls[0];
    expect((formData as FormData).get("rating")).toBe("5");

    await waitFor(() => expect(onSubmitted).toHaveBeenCalledTimes(1));
  });
});
