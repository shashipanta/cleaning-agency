export type RoleType = "ADMIN" | "CLIENT" | "CLEANER";

interface User {
  id: string;
  role: RoleType;
  name?: string | null;
  email?: string | null;
}
