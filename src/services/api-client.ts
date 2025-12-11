/**
 * API Client with Clerk Authentication
 *
 * Axios instance configured to automatically include Clerk bearer token
 * for authenticated API requests.
 */

import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

/**
 * Public API client - no authentication required
 */
export const publicApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Creates an authenticated API client with Clerk bearer token
 *
 * @param getToken - Clerk's getToken function from useAuth()
 * @returns Axios instance with auth interceptor
 *
 * @example
 * ```tsx
 * "use client";
 *
 * import { useAuth } from "@clerk/nextjs";
 * import { createAuthenticatedApi } from "@/services/api-client";
 *
 * export function MyComponent() {
 *   const { getToken } = useAuth();
 *   const api = createAuthenticatedApi(getToken);
 *
 *   const fetchData = async () => {
 *     const response = await api.get("/protected/data");
 *     return response.data;
 *   };
 * }
 * ```
 */
export function createAuthenticatedApi(getToken: () => Promise<string | null>) {
  const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  api.interceptors.request.use(
    async (config) => {
      const token = await getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  return api;
}
