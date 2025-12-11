/**
 * Mock User Data
 *
 * This file contains mock data for development and testing.
 * Replace with actual API calls in production.
 */

import { User } from "@/types/user";

export const mockUsers: User[] = [
  {
    id: "1",
    email: "john@example.com",
    name: "John Doe",
    avatar: "/avatars/john.png",
    role: "admin",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    email: "jane@example.com",
    name: "Jane Smith",
    avatar: "/avatars/jane.png",
    role: "user",
    createdAt: new Date("2024-02-15"),
  },
];
