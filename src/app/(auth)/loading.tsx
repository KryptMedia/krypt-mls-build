/**
 * Auth Loading State
 *
 * Displayed while auth pages are loading.
 */

import { Loading } from "@/components/shared/loading";

export default function AuthLoading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Loading size="lg" />
    </div>
  );
}
