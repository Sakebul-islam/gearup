import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RegisterForm } from "./register-form";
import { registerAction } from "../_actions/auth-actions";

vi.mock("../_actions/auth-actions", () => ({
  registerAction: vi.fn(),
}));

const mockedRegisterAction = vi.mocked(registerAction);

describe("RegisterForm", () => {
  beforeEach(() => {
    mockedRegisterAction.mockReset();
  });

  it("shows an inline error when the server rejects the email", async () => {
    // The email is well-formed so jsdom's native type="email" constraint
    // validation lets the submit through to the (mocked) server action —
    // this test is about rendering a server-returned field error inline,
    // not about the browser's own HTML5 validation.
    mockedRegisterAction.mockResolvedValue({
      success: false,
      message: "Validation failed",
      errorDetails: {
        name: "ValidationError",
        issues: [{ path: "email", message: "email must be a valid email address" }],
      },
    });

    const user = userEvent.setup();
    render(<RegisterForm />);

    await user.type(screen.getByLabelText("Full name"), "Alex Rider");
    await user.type(screen.getByLabelText("Email"), "alex@example.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /create account/i }));

    expect(
      await screen.findByText("email must be a valid email address"),
    ).toBeInTheDocument();
  });

  it("calls the register action with the submitted fields and defaults role to CUSTOMER", async () => {
    mockedRegisterAction.mockResolvedValue({
      success: true,
      message: "Account created",
      data: null,
    });

    const user = userEvent.setup();
    render(<RegisterForm />);

    await user.type(screen.getByLabelText("Full name"), "Alex Rider");
    await user.type(screen.getByLabelText("Email"), "alex@example.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /create account/i }));

    await waitFor(() => expect(mockedRegisterAction).toHaveBeenCalledTimes(1));

    const [, formData] = mockedRegisterAction.mock.calls[0] as [unknown, FormData];
    expect(formData.get("name")).toBe("Alex Rider");
    expect(formData.get("email")).toBe("alex@example.com");
    expect(formData.get("password")).toBe("password123");
    expect(formData.get("role")).toBe("CUSTOMER");
  });

  it("submits role=PROVIDER when the provider option is selected", async () => {
    mockedRegisterAction.mockResolvedValue({
      success: true,
      message: "Account created",
      data: null,
    });

    const user = userEvent.setup();
    render(<RegisterForm />);

    await user.type(screen.getByLabelText("Full name"), "Sam Provider");
    await user.type(screen.getByLabelText("Email"), "sam@example.com");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("radio", { name: /provider/i }));
    await user.click(screen.getByRole("button", { name: /create account/i }));

    await waitFor(() => expect(mockedRegisterAction).toHaveBeenCalledTimes(1));

    const [, formData] = mockedRegisterAction.mock.calls[0] as [unknown, FormData];
    expect(formData.get("role")).toBe("PROVIDER");
  });
});
