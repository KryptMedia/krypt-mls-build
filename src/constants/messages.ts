/**
 * Message Constants
 *
 * Centralized message strings for consistency.
 */

export const MESSAGES = {
  // Success messages
  SUCCESS: {
    LOGIN: "Successfully logged in",
    SIGNUP: "Account created successfully",
    LOGOUT: "Successfully logged out",
    PROFILE_UPDATE: "Profile updated successfully",
    PASSWORD_CHANGE: "Password changed successfully",
  },

  // Error messages
  ERROR: {
    GENERIC: "Something went wrong. Please try again.",
    UNAUTHORIZED: "You must be logged in to access this page",
    FORBIDDEN: "You do not have permission to access this resource",
    NOT_FOUND: "The requested resource was not found",
    INVALID_CREDENTIALS: "Invalid email or password",
    EMAIL_EXISTS: "An account with this email already exists",
    VALIDATION: "Please check your input and try again",
  },

  // Loading messages
  LOADING: {
    DEFAULT: "Loading...",
    SUBMITTING: "Submitting...",
    SAVING: "Saving...",
  },
} as const;

export type Messages = typeof MESSAGES;
