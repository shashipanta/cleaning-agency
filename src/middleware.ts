import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const roleMap: Record<string, string[]> = {
  "/api/admin": ["ADMIN"],
  "/api/cleaner": ["CLEANER"],
  "/api/client": ["CLIENT"],
};

export async function middleware(req: NextRequest) {
  console.log("MiddleWare is handling request");

  const pathname = req.nextUrl.pathname;
  const routePrefix = Object.keys(roleMap).find((prefix) =>
    pathname.startsWith(prefix),
  );
  if (!routePrefix) return NextResponse.next();

  const allowedRoles = roleMap[routePrefix];
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }
  if (!allowedRoles.includes(session.user.role)) {
    return NextResponse.json(
      { success: false, message: "Forbidden" },
      { status: 403 },
    );
  }

  return NextResponse.next();
}

export const config = { matcher: ["/api/:path*"] };
