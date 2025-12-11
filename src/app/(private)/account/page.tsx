/**
 * Account Page
 *
 * User account settings and profile page.
 */

import { Metadata } from "next";
import { ProfileForm } from "@/components/features/user/profile-form";

export const metadata: Metadata = {
  title: "Account",
  description: "Manage your account settings",
};

export default function AccountPage() {
  return (
    <div>
      <h1>Account Settings</h1>
      <ProfileForm />
    </div>
  );
}
