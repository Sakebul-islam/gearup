import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UsersFilters } from "./users-filters";

const replace = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => "/dashboard/admin/users",
  useSearchParams: () => new URLSearchParams(""),
}));

describe("UsersFilters", () => {
  beforeEach(() => {
    replace.mockReset();
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("debounces the search input and updates the URL with searchTerm, resetting page to 1", async () => {
    const user = userEvent.setup({ delay: null });
    render(<UsersFilters />);

    const input = screen.getByLabelText("Search users");
    await user.type(input, "alex");

    // Not yet fired — debounce hasn't elapsed.
    expect(replace).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(500);

    expect(replace).toHaveBeenCalledTimes(1);
    const url = replace.mock.calls[0][0] as string;
    expect(url).toContain("/dashboard/admin/users?");
    expect(url).toContain("searchTerm=alex");
    expect(url).toContain("page=1");
  });
});
