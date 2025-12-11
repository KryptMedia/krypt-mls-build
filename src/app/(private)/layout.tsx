/**
 * Private/Protected Layout
 *
 * Layout for authenticated pages.
 * This layout should verify authentication before rendering.
 */

import { DashboardLayout } from "@/components/layouts/dashboard-layout";

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Add authentication check here
  // const session = await getSession();
  // if (!session) redirect("/login");

  return <DashboardLayout>{children}</DashboardLayout>;
}
