// Dependency-free validation, mirroring backend/src/utils/validators.ts field
// for field (same regexes, same min/max rules) so the frontend never disagrees
// with the backend about what's valid. No zod/yup — same philosophy as the
// backend's own hand-written validators.

export type Issue = { path: string; message: string };

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Source = FormData | Record<string, unknown>;

const getValue = (source: Source, path: string): unknown => {
  if (typeof FormData !== "undefined" && source instanceof FormData) {
    const value = source.get(path);
    return value === null ? undefined : value;
  }
  return (source as Record<string, unknown>)[path];
};

export const createValidator = () => {
  const issues: Issue[] = [];

  const fail = (path: string, message: string): undefined => {
    issues.push({ path, message });
    return undefined;
  };

  const requiredString = (
    source: Source,
    path: string,
    options?: { min?: number; max?: number },
  ): string | undefined => {
    const value = getValue(source, path);
    if (
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "")
    ) {
      return fail(path, `${path} is required`);
    }
    if (typeof value !== "string") {
      return fail(path, `${path} must be a string`);
    }
    const trimmed = value.trim();
    if (options?.min !== undefined && trimmed.length < options.min) {
      return fail(path, `${path} must be at least ${options.min} characters`);
    }
    if (options?.max !== undefined && trimmed.length > options.max) {
      return fail(path, `${path} must be at most ${options.max} characters`);
    }
    return trimmed;
  };

  const optionalString = (
    source: Source,
    path: string,
    options?: { min?: number; max?: number },
  ): string | undefined => {
    const value = getValue(source, path);
    if (value === undefined || value === null || value === "") {
      return undefined;
    }
    return requiredString(source, path, options);
  };

  const email = (source: Source, path: string): string | undefined => {
    const value = requiredString(source, path);
    if (value === undefined) return undefined;
    if (!EMAIL_REGEX.test(value)) {
      return fail(path, `${path} must be a valid email address`);
    }
    return value.toLowerCase();
  };

  const uuid = (source: Source, path: string): string | undefined => {
    const value = requiredString(source, path);
    if (value === undefined) return undefined;
    if (!UUID_REGEX.test(value)) {
      return fail(path, `${path} must be a valid uuid`);
    }
    return value;
  };

  const requiredNumber = (
    source: Source,
    path: string,
    options?: { min?: number; max?: number; integer?: boolean },
  ): number | undefined => {
    const raw = getValue(source, path);
    if (raw === undefined || raw === null || raw === "") {
      return fail(path, `${path} is required`);
    }
    const value = typeof raw === "number" ? raw : Number(raw);
    if (typeof raw === "boolean" || Number.isNaN(value)) {
      return fail(path, `${path} must be a number`);
    }
    if (options?.integer && !Number.isInteger(value)) {
      return fail(path, `${path} must be an integer`);
    }
    if (options?.min !== undefined && value < options.min) {
      return fail(path, `${path} must be at least ${options.min}`);
    }
    if (options?.max !== undefined && value > options.max) {
      return fail(path, `${path} must be at most ${options.max}`);
    }
    return value;
  };

  const optionalNumber = (
    source: Source,
    path: string,
    options?: { min?: number; max?: number; integer?: boolean },
  ): number | undefined => {
    const raw = getValue(source, path);
    if (raw === undefined || raw === null || raw === "") return undefined;
    return requiredNumber(source, path, options);
  };

  const requiredEnum = <T extends string>(
    source: Source,
    path: string,
    values: readonly T[],
  ): T | undefined => {
    const value = getValue(source, path);
    if (value === undefined || value === null || value === "") {
      return fail(path, `${path} is required`);
    }
    if (typeof value !== "string" || !values.includes(value as T)) {
      return fail(path, `${path} must be one of: ${values.join(", ")}`);
    }
    return value as T;
  };

  const optionalEnum = <T extends string>(
    source: Source,
    path: string,
    values: readonly T[],
  ): T | undefined => {
    const value = getValue(source, path);
    if (value === undefined || value === null || value === "") return undefined;
    return requiredEnum(source, path, values);
  };

  const requiredBoolean = (source: Source, path: string): boolean | undefined => {
    const value = getValue(source, path);
    if (value === "true" || value === "on" || value === true) return true;
    if (value === "false" || value === undefined || value === null || value === false) {
      return false;
    }
    return fail(path, `${path} must be a boolean`);
  };

  const requiredDate = (source: Source, path: string): Date | undefined => {
    const raw = getValue(source, path);
    if (raw === undefined || raw === null || raw === "") {
      return fail(path, `${path} is required`);
    }
    if (typeof raw !== "string") {
      return fail(path, `${path} must be a date string (use YYYY-MM-DD)`);
    }
    const value = new Date(raw);
    if (Number.isNaN(value.getTime())) {
      return fail(path, `${path} must be a valid date (use YYYY-MM-DD)`);
    }
    return value;
  };

  const optionalUrl = (source: Source, path: string): string | undefined => {
    const value = optionalString(source, path);
    if (value === undefined) return undefined;
    try {
      new URL(value);
      return value;
    } catch {
      return fail(path, `${path} must be a valid url`);
    }
  };

  return {
    issues,
    fail,
    requiredString,
    optionalString,
    email,
    uuid,
    requiredNumber,
    optionalNumber,
    requiredEnum,
    optionalEnum,
    requiredBoolean,
    requiredDate,
    optionalUrl,
    isValid: () => issues.length === 0,
  };
};

/** Standard shape for a failed client-side pre-check, mirroring the backend's AppError envelope. */
export const validationErrorResponse = (issues: Issue[]) => ({
  success: false as const,
  message: "Validation failed",
  errorDetails: { name: "ValidationError", issues },
});

/** Look up the message for a field from an issues array (for inline form errors). */
export const issueFor = (issues: Issue[] | undefined, path: string): string | undefined =>
  issues?.find((issue) => issue.path === path)?.message;
