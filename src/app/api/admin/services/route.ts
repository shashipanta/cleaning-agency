import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ServiceService } from "@/services/service.service";
import { logger } from "@/lib/logger";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const service = await ServiceService.create(body);

  return NextResponse.json({
    success: true,
    message: "Service created successfully",
    data: service,
  });
}

export async function GET() {
  try {
    const services = await prisma.service.findMany();
    return NextResponse.json(services);
  } catch (error) {
    logger.error({ error }, 'Error fetching services');
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
