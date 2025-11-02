import { prisma } from "@/lib/prisma";
import { CreateServiceDto } from "@/dto/service.dto";

export const ServiceService = {
  async create(dto: CreateServiceDto) {
    return prisma.service.create({
      data: {
        ...dto,
        rate: dto.rate.toString()
      }
    });
  },
};
