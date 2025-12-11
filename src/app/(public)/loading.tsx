/**
 * Public Loading State
 *
 * Displayed while public pages are loading.
 */

import { Loading } from "@/components/shared/loading";

export default function PublicLoading() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <Loading size="md" />
    </div>
  );
}
