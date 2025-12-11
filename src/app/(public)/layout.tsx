/**
 * Public Layout
 *
 * Layout for all public-facing pages.
 * Includes header and footer navigation.
 */

import { MainLayout } from "@/components/layouts/main-layout";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}
