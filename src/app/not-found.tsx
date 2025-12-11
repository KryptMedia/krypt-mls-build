/**
 * Global Not Found Page
 *
 * Displayed when a page is not found (404).
 */

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground mb-4">Page not found</p>
      <Link href="/" className="underline">
        Go back home
      </Link>
    </div>
  );
}
