import { User, UserRole } from "../../types/user";
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;

const USER_STORAGE_KEY = "bbk_user";

export function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return { name: "Guest Reader", email: "reader@booksbykilo.in", role: "customer" };
    return JSON.parse(raw);
  } catch {
    return { name: "Guest Reader", email: "reader@booksbykilo.in", role: "customer" };
  }
}

export function saveStoredUser(user: User | null): void {
  try {
    if (user) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  } catch (err) {
    console.error("Failed to update user session storage", err);
  }
}

export function hasRole(user: User | null, requiredRole: UserRole): boolean {
  if (!user) return false;
  if (user.role === "admin") return true; // admin has all permissions
  return user.role === requiredRole;
}
