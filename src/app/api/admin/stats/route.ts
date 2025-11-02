import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const totalClients = await prisma.user.count({ where: { role: "CLIENT" } });
  const totalCleaners = await prisma.user.count({ where: { role: "CLEANER" } });
  const activeBookings = await prisma.booking.count({ where: { status: "ONGOING" } });
  const completedBookings = await prisma.booking.count({ where: { status: "COMPLETED" } });
  const pendingBookings = await prisma.booking.count({ where: { status: "PENDING" } });

  return NextResponse.json({
    success: true,
    message: "Stats fetched successfully",
    data: { totalClients, totalCleaners, activeBookings, completedBookings, pendingBookings },
  });
}

