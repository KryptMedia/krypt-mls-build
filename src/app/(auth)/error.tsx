"use client";

/**
 * Auth Error Boundary
 *
 * Displayed when an error occurs in auth pages.
 */

import { ErrorBoundary } from "@/components/shared/error-boundary";

export default function AuthError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorBoundary error={error} reset={reset} />;
}
