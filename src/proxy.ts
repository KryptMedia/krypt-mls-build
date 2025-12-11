import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

/**
 * Next.js 16 Proxy Configuration with Clerk Auth
 *
 * proxy.ts replaces middleware.ts in Next.js 16
 * This file handles request interception at the network boundary
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/proxy
 * @see https://clerk.com/docs/references/nextjs/clerk-middleware
 */

// Public routes that don't require authentication
// Note: Signup is disabled - users are created via Clerk dashboard
const isPublicRoute = createRouteMatcher([
  "/",
  "/about",
  "/contact",
  "/login",
  "/sign-in(.*)",
  "/api/health",
]);

export default clerkMiddleware(async (auth, request) => {
  // Protect all routes except public ones
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

/**
 * Matcher configuration
 * Defines which routes the proxy should run on
 */
export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
