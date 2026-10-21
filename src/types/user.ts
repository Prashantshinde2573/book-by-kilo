export type UserRole = "customer" | "admin" | "pos_operator" | "vendor" | "franchise";

export interface User {
  id?: string;
  name: string;
  email: string;
  role?: UserRole;
  phone?: string;
}
