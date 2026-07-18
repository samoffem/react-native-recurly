import type { FieldErrors } from "@/lib/auth/validation";

type ClerkFieldErrors = {
  fields?: Record<string, { message?: string } | undefined> | object;
  global?: { message?: string }[];
};

type ClerkApiError = {
  errors?: { code?: string; longMessage?: string; message?: string }[];
  message?: string;
};

const FRIENDLY_MESSAGES: Record<string, string> = {
  form_identifier_not_found: "We couldn't find an account with that email.",
  form_password_incorrect: "That password doesn't match this account.",
  form_password_pwned: "This password has appeared in a data breach. Please choose a different one.",
  form_code_incorrect: "That code is incorrect. Please try again.",
  form_param_format_invalid: "Please check your details and try again.",
  form_password_length_too_short: "Password must be at least 8 characters.",
  form_password_not_strong_enough: "Choose a stronger password with letters and numbers.",
  form_identifier_exists: "An account with this email already exists.",
  too_many_requests: "Too many attempts. Please wait a moment and try again.",
};

function getFriendlyMessage(code?: string, fallback?: string): string | undefined {
  if (!code && !fallback) return undefined;
  if (code && FRIENDLY_MESSAGES[code]) return FRIENDLY_MESSAGES[code];
  return fallback;
}

function getFieldMessage(
  fields: ClerkFieldErrors["fields"],
  fieldName: string,
): string | undefined {
  if (!fields || typeof fields !== "object") return undefined;

  const field = (fields as Record<string, { message?: string } | undefined>)[fieldName];
  return field?.message;
}

export function mapClerkFieldErrors(
  clerkErrors: { fields?: unknown } | null | undefined,
  fieldMap: Record<string, keyof FieldErrors> = {
    identifier: "email",
    emailAddress: "email",
    password: "password",
    confirmPassword: "confirmPassword",
    code: "code",
  },
): FieldErrors {
  const mapped: FieldErrors = {};

  if (!clerkErrors?.fields) {
    return mapped;
  }

  const fields = clerkErrors.fields as ClerkFieldErrors["fields"];

  for (const [clerkField, targetField] of Object.entries(fieldMap)) {
    const message = getFieldMessage(fields, clerkField);
    if (message) {
      mapped[targetField] = message;
    }
  }

  return mapped;
}

export function getClerkFieldMessage(
  fields: unknown,
  fieldName: string,
): string | undefined {
  return getFieldMessage(fields as ClerkFieldErrors["fields"], fieldName);
}

export function getClerkFormError(error: ClerkApiError | null | undefined): string | undefined {
  if (!error) return undefined;

  const firstError = error.errors?.[0];
  return getFriendlyMessage(firstError?.code, firstError?.longMessage ?? firstError?.message ?? error.message);
}

export function mergeFieldErrors(...sources: FieldErrors[]): FieldErrors {
  return sources.reduce<FieldErrors>((acc, source) => ({ ...acc, ...source }), {});
}
