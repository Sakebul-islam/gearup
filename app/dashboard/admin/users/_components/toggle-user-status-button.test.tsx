import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "sonner";
import { ToggleUserStatusButton } from "./toggle-user-status-button";
import { updateUserStatusAction } from "../../_actions/users";

vi.mock("../../_actions/users", () => ({
  updateUserStatusAction: vi.fn(),
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

const mockedAction = vi.mocked(updateUserStatusAction);

describe("ToggleUserStatusButton", () => {
  beforeEach(() => {
    mockedAction.mockReset();
    vi.mocked(toast.success).mockReset();
    vi.mocked(toast.error).mockReset();
  });

  it("calls the action with SUSPENDED when the user is currently ACTIVE", async () => {
    mockedAction.mockResolvedValue({ success: true, message: "ok", data: null });
    const user = userEvent.setup();

    render(<ToggleUserStatusButton userId="user-1" currentStatus="ACTIVE" />);

    expect(screen.getByRole("button", { name: "Suspend" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Suspend" }));

    await waitFor(() => {
      expect(mockedAction).toHaveBeenCalledWith("user-1", "SUSPENDED");
    });
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("User suspended");
    });
  });

  it("calls the action with ACTIVE when the user is currently SUSPENDED", async () => {
    mockedAction.mockResolvedValue({ success: true, message: "ok", data: null });
    const user = userEvent.setup();

    render(<ToggleUserStatusButton userId="user-2" currentStatus="SUSPENDED" />);

    expect(screen.getByRole("button", { name: "Activate" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Activate" }));

    await waitFor(() => {
      expect(mockedAction).toHaveBeenCalledWith("user-2", "ACTIVE");
    });
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("User activated");
    });
  });

  it("shows an error toast when the action fails", async () => {
    mockedAction.mockResolvedValue({ success: false, message: "Admins cannot change their own status." });
    const user = userEvent.setup();

    render(<ToggleUserStatusButton userId="user-3" currentStatus="ACTIVE" />);
    await user.click(screen.getByRole("button", { name: "Suspend" }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Admins cannot change their own status.");
    });
  });
});
