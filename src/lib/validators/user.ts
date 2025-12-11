/**
 * User Validation Schemas
 *
 * Validation schemas for user-related forms.
 */

export interface ProfileInput {
  name: string;
  email: string;
  bio?: string;
}

export interface PasswordChangeInput {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export function validateProfileInput(
  input: ProfileInput,
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.name) errors.name = "Name is required";
  if (!input.email) errors.email = "Email is required";
  if (input.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors.email = "Invalid email format";
  }

  return errors;
}

export function validatePasswordChange(
  input: PasswordChangeInput,
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.currentPassword) {
    errors.currentPassword = "Current password is required";
  }

  if (!input.newPassword) {
    errors.newPassword = "New password is required";
  } else if (input.newPassword.length < 8) {
    errors.newPassword = "Password must be at least 8 characters";
  }

  if (input.newPassword !== input.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
}
