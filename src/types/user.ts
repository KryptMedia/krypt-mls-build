/**
 * User Types
 *
 * Type definitions for user-related entities.
 */

export type UserRole = "admin" | "user" | "guest";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string | null;
  role: UserRole;
  createdAt: Date;
  updatedAt?: Date;
}

export interface UserProfile extends User {
  bio?: string;
  phone?: string;
  address?: string;
}

export interface Session {
  user: User;
  expires: Date;
}
