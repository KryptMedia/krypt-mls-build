/**
 * Sign Up Page
 *
 * Signup is disabled - redirects to login.
 * Users are created via Clerk dashboard only.
 */

import { redirect } from "next/navigation";

export default function SignUpPage() {
  redirect("/login");
}
