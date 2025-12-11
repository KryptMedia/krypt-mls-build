/**
 * Dashboard Layout Component
 *
 * Layout wrapper for authenticated/dashboard pages.
 */

interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
}

export function DashboardLayout({ children, sidebar }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen flex">
      {sidebar && <aside className="w-64 border-r">{sidebar}</aside>}
      <main className="flex-1">{children}</main>
    </div>
  );
}
