export type FieldErrors = {
  email?: string;
  password?: string;
  confirmPassword?: string;
  code?: string;
  form?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | undefined {
  const trimmed = email.trim();

  if (!trimmed) {
    return "Email is required";
  }

  if (!EMAIL_REGEX.test(trimmed)) {
    return "Enter a valid email address";
  }

  return undefined;
}

export function validatePassword(password: string, options?: { minLength?: number }): string | undefined {
  const minLength = options?.minLength ?? 8;

  if (!password) {
    return "Password is required";
  }

  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters`;
  }

  return undefined;
}

export function validateConfirmPassword(password: string, confirmPassword: string): string | undefined {
  if (!confirmPassword) {
    return "Please confirm your password";
  }

  if (password !== confirmPassword) {
    return "Passwords do not match";
  }

  return undefined;
}

export function validateVerificationCode(code: string): string | undefined {
  const trimmed = code.trim();

  if (!trimmed) {
    return "Verification code is required";
  }

  if (!/^\d{6}$/.test(trimmed)) {
    return "Enter the 6-digit code from your email";
  }

  return undefined;
}

export function validateSignInForm(email: string, password: string): FieldErrors {
  const errors: FieldErrors = {};

  const emailError = validateEmail(email);
  const passwordError = validatePassword(password, { minLength: 1 });

  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;

  return errors;
}

export function validateSignUpForm(
  email: string,
  password: string,
  confirmPassword: string,
): FieldErrors {
  const errors: FieldErrors = {};

  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  const confirmPasswordError = validateConfirmPassword(password, confirmPassword);

  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  if (confirmPasswordError) errors.confirmPassword = confirmPasswordError;

  return errors;
}

export function hasFieldErrors(errors: FieldErrors): boolean {
  return Object.values(errors).some(Boolean);
}
