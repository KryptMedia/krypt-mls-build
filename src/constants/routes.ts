/**
 * Route Constants
 *
 * Centralized route definitions.
 */

export const ROUTES = {
  // Public routes
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",

  // Auth routes
  LOGIN: "/login",
  SIGNUP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",

  // Protected routes
  DASHBOARD: "/dashboard",
  ACCOUNT: "/account",
  SETTINGS: "/settings",

  // API routes
  API: {
    AUTH: "/api/auth",
    USERS: "/api/users",
    PRODUCTS: "/api/products",
  },
} as const;

export type Routes = typeof ROUTES;
