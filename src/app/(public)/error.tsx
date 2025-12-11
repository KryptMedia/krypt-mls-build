"use client";

/**
 * Public Error Boundary
 *
 * Displayed when an error occurs in public pages.
 */

import { ErrorBoundary } from "@/components/shared/error-boundary";

export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorBoundary error={error} reset={reset} />;
}
