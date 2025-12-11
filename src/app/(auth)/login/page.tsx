/**
 * Login Page
 *
 * User authentication page using Clerk.
 * Signup is disabled - users are created via Clerk dashboard.
 */

import { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your account",
};

export default function LoginPage() {
  return (
    <SignIn
      fallbackRedirectUrl="/"
      appearance={{
        elements: {
          footerAction: { display: "none" },
        },
      }}
    />
  );
}
