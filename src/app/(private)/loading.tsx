/**
 * Private Loading State
 *
 * Displayed while protected pages are loading.
 */

import { Loading } from "@/components/shared/loading";

export default function PrivateLoading() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <Loading size="md" />
    </div>
  );
}
