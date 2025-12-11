/**
 * Auth Validation Schemas
 *
 * Validation schemas for authentication forms.
 * TODO: Add your preferred validation library (zod, yup, etc.)
 */

// Example with plain TypeScript validation
// Replace with zod/yup schemas as needed

export interface LoginInput {
  email: string;
  password: string;
}

export interface SignupInput {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function validateEmail(email: string): string | null {
  if (!email) return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Invalid email format";
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  return null;
}

export function validateLoginInput(input: LoginInput): Record<string, string> {
  const errors: Record<string, string> = {};

  const emailError = validateEmail(input.email);
  if (emailError) errors.email = emailError;

  const passwordError = validatePassword(input.password);
  if (passwordError) errors.password = passwordError;

  return errors;
}

export function validateSignupInput(
  input: SignupInput,
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.name) errors.name = "Name is required";

  const emailError = validateEmail(input.email);
  if (emailError) errors.email = emailError;

  const passwordError = validatePassword(input.password);
  if (passwordError) errors.password = passwordError;

  if (input.password !== input.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
}
