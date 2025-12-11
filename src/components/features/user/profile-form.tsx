"use client";

/**
 * Profile Form Component
 *
 * Client component for updating user profile.
 */

import { useActionState } from "react";
import { updateProfile, type UserActionState } from "@/lib/actions/user";

const initialState: UserActionState = {};

export function ProfileForm() {
  const [state, formAction, isPending] = useActionState(
    updateProfile,
    initialState,
  );

  return (
    <form action={formAction}>
      {/* TODO: Implement profile form UI */}
      {state.error && <p>{state.error}</p>}
      {state.success && <p>Profile updated successfully!</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
