"use client";

/**
 * Root Providers
 *
 * Combines all context providers into a single component.
 * Wrap the root layout with this component.
 *
 * @example
 * // In root layout.tsx
 * import { Providers } from "@/providers";
 *
 * export default function RootLayout({ children }) {
 *   return (
 *     <html>
 *       <body>
 *         <Providers>{children}</Providers>
 *       </body>
 *     </html>
 *   );
 * }
 */

import { ThemeProvider } from "./theme-provider";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider>
      {/* Add more providers here as needed */}
      {children}
    </ThemeProvider>
  );
}
