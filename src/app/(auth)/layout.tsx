/**
 * Auth Layout
 *
 * Layout for authentication pages (login, signup, forgot-password, etc.).
 * Centered layout for Clerk auth components.
 */

export default function AuthGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      {children}
    </div>
  );
}
