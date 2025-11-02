import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET all users
export async function GET() {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true },
  });
  return NextResponse.json({ success: true, message: "Users fetched", data: users });
}

// PATCH toggle active
export async function PATCH(req: Request) {
  const body = await req.json();
  const { id, active } = body;

  const user = await prisma.user.update({
    where: { id },
    data: { active },
  });

  return NextResponse.json({ success: true, message: "User status updated", data: user });
}
