import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./login-form";
import { loginAction } from "../_actions/auth-actions";

vi.mock("../_actions/auth-actions", () => ({
  loginAction: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

const mockedLoginAction = vi.mocked(loginAction);

describe("LoginForm", () => {
  beforeEach(() => {
    mockedLoginAction.mockReset();
  });

  it("shows an inline error when the server rejects the email", async () => {
    // The email is well-formed so jsdom's native type="email" constraint
    // validation lets the submit through to the (mocked) server action —
    // this test is about rendering a server-returned field error inline,
    // not about the browser's own HTML5 validation.
    mockedLoginAction.mockResolvedValue({
      success: false,
      message: "Validation failed",
      errorDetails: {
        name: "ValidationError",
        issues: [{ path: "email", message: "email must be a valid email address" }],
      },
    });

    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText("Email"), "user@example.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(
      await screen.findByText("email must be a valid email address"),
    ).toBeInTheDocument();
  });

  it("calls the login action with the submitted credentials", async () => {
    mockedLoginAction.mockResolvedValue({
      success: true,
      message: "Logged in successfully",
      data: null,
    });

    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText("Email"), "user@example.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /login/i }));

    await waitFor(() => expect(mockedLoginAction).toHaveBeenCalledTimes(1));

    // loginAction is bound as loginAction.bind(null, redirectTo), so the
    // recorded call is (redirectTo, prevState, formData).
    const [redirectToArg, , formData] = mockedLoginAction.mock.calls[0] as [
      string,
      unknown,
      FormData,
    ];
    expect(redirectToArg).toBe("");
    expect(formData.get("email")).toBe("user@example.com");
    expect(formData.get("password")).toBe("password123");
  });
});
