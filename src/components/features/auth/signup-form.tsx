"use client";

/**
 * Sign Up Form Component
 *
 * Client component for handling user registration.
 */

import { useActionState } from "react";
import { signUp, type AuthState } from "@/lib/actions/auth";

const initialState: AuthState = {};

export function SignUpForm() {
  const [state, formAction, isPending] = useActionState(signUp, initialState);

  return (
    <form action={formAction}>
      {/* TODO: Implement signup form UI */}
      {state.error && <p>{state.error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? "Creating account..." : "Sign Up"}
      </button>
    </form>
  );
}
