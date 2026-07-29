import { describe, expect, it } from "vitest";
import { createValidator, EMAIL_REGEX, UUID_REGEX } from "./validation";

describe("createValidator", () => {
  it("accepts valid required strings within bounds", () => {
    const v = createValidator();
    const name = v.requiredString({ name: "Alex" }, "name", { min: 2, max: 255 });
    expect(name).toBe("Alex");
    expect(v.isValid()).toBe(true);
  });

  it("rejects a missing required string", () => {
    const v = createValidator();
    v.requiredString({}, "name", { min: 2 });
    expect(v.isValid()).toBe(false);
    expect(v.issues[0]).toEqual({ path: "name", message: "name is required" });
  });

  it("rejects a too-short password (backend min is 6)", () => {
    const v = createValidator();
    v.requiredString({ password: "abc" }, "password", { min: 6, max: 128 });
    expect(v.isValid()).toBe(false);
  });

  it("normalizes and validates email", () => {
    const v = createValidator();
    const email = v.email({ email: "Test@Example.com" }, "email");
    expect(email).toBe("test@example.com");
    expect(v.isValid()).toBe(true);
  });

  it("rejects an invalid email", () => {
    const v = createValidator();
    v.email({ email: "not-an-email" }, "email");
    expect(v.isValid()).toBe(false);
  });

  it("validates uuid format", () => {
    const v = createValidator();
    v.uuid({ id: "not-a-uuid" }, "id");
    expect(v.isValid()).toBe(false);
  });

  it("reads values off FormData", () => {
    const form = new FormData();
    form.set("email", "user@example.com");
    const v = createValidator();
    const email = v.email(form, "email");
    expect(email).toBe("user@example.com");
  });

  it("enforces numeric bounds (e.g. gear pricePerDay >= 0.01)", () => {
    const v = createValidator();
    v.requiredNumber({ pricePerDay: 0 }, "pricePerDay", { min: 0.01 });
    expect(v.isValid()).toBe(false);
  });

  it("enforces enum membership (e.g. role)", () => {
    const v = createValidator();
    v.requiredEnum({ role: "HACKER" }, "role", ["CUSTOMER", "PROVIDER"] as const);
    expect(v.isValid()).toBe(false);
  });
});

describe("shared regexes match the backend exactly", () => {
  it("EMAIL_REGEX", () => {
    expect(EMAIL_REGEX.test("a@b.com")).toBe(true);
    expect(EMAIL_REGEX.test("invalid")).toBe(false);
  });

  it("UUID_REGEX", () => {
    expect(UUID_REGEX.test("123e4567-e89b-12d3-a456-426614174000")).toBe(true);
    expect(UUID_REGEX.test("not-a-uuid")).toBe(false);
  });
});
