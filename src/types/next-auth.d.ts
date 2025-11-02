import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "ADMIN" | "CLIENT" | "CLEANER";
    } & DefaultSession["user"];
  }
  interface User {
    id: string;
    role: "ADMIN" | "CLIENT" | "CLEANER";
  }
}
