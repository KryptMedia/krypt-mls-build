/**
 * Application Configuration
 *
 * Central configuration file for the application.
 */

export const config = {
  // App info
  name: "Next.js App",
  description: "A Next.js 16 application",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",

  // API
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",

  // Auth
  auth: {
    sessionCookieName: "session-token",
    sessionMaxAge: 60 * 60 * 24 * 7, // 7 days
  },

  // Pagination
  pagination: {
    defaultLimit: 10,
    maxLimit: 100,
  },
} as const;

export type Config = typeof config;
