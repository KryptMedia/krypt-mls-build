"use client";

/**
 * Private Error Boundary
 *
 * Displayed when an error occurs in protected pages.
 */

import { ErrorBoundary } from "@/components/shared/error-boundary";

export default function PrivateError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorBoundary error={error} reset={reset} />;
}
