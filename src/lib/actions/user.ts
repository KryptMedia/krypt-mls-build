"use server";

/**
 * User Server Actions
 *
 * Contains all user-related server actions.
 */

import { revalidatePath } from "next/cache";

export type UserActionState = {
  error?: string;
  success?: boolean;
};

export async function updateProfile(
  prevState: UserActionState,
  formData: FormData,
): Promise<UserActionState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;

  // TODO: Implement actual profile update logic

  if (!name || !email) {
    return { error: "Name and email are required" };
  }

  // TODO: Update user in database
  // await updateUser(userId, { name, email });

  revalidatePath("/account");
  return { success: true };
}

export async function updatePassword(
  prevState: UserActionState,
  formData: FormData,
): Promise<UserActionState> {
  const currentPassword = formData.get("currentPassword") as string;
  const newPassword = formData.get("newPassword") as string;

  // TODO: Implement actual password update logic

  if (!currentPassword || !newPassword) {
    return { error: "Both passwords are required" };
  }

  // TODO: Verify current password and update
  // await verifyAndUpdatePassword(userId, currentPassword, newPassword);

  return { success: true };
}

export async function deleteAccount(): Promise<UserActionState> {
  // TODO: Implement actual account deletion logic
  // await deleteUser(userId);

  return { success: true };
}
