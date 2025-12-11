/**
 * User Data Fetching Functions
 *
 * Contains all user-related data fetching logic.
 * These functions should be used in Server Components.
 */

import { User } from "@/types/user";
import { mockUsers } from "./mock/users";

export async function getUser(id: string): Promise<User | null> {
  // TODO: Replace with actual data fetching
  return mockUsers.find((user) => user.id === id) ?? null;
}

export async function getUsers(): Promise<User[]> {
  // TODO: Replace with actual data fetching
  return mockUsers;
}

export async function getCurrentUser(): Promise<User | null> {
  // TODO: Implement session-based user fetching
  return null;
}
