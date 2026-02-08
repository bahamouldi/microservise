import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBookingDto } from "./dto/create-booking.dto";
import { UpdateBookingStatusDto } from "./dto/update-booking.dto";

@Injectable()
export class BookingService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateBookingDto) {
    return this.prisma.booking.create({
      data: {
        userId: dto.userId,
        sessionId: dto.sessionId,
        tickets: {
          create: dto.tickets.map((t) => ({
            seatId: t.seatId,
            price: t.price,
          })),
        },
      },
      include: { tickets: true },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { tickets: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: { tickets: true },
    });
    if (!booking) throw new NotFoundException("Booking introuvable");
    return booking;
  }

  async updateStatus(id: string, dto: UpdateBookingStatusDto) {
    await this.findOne(id);
    return this.prisma.booking.update({
      where: { id },
      data: { status: dto.status },
      include: { tickets: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.booking.delete({ where: { id } });
  }
}
