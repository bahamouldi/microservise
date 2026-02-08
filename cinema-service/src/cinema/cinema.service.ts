import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateCinemaDto } from "./dto/create-cinema.dto";
import { UpdateCinemaDto } from "./dto/update-cinema.dto";

@Injectable()
export class CinemaService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateCinemaDto) {
    return this.prisma.cinema.create({
      data: dto,
      include: { rooms: true },
    });
  }

  findAll() {
    return this.prisma.cinema.findMany({
      include: { rooms: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string) {
    const cinema = await this.prisma.cinema.findUnique({
      where: { id },
      include: { rooms: true },
    });
    if (!cinema) throw new NotFoundException("Cinema introuvable");
    return cinema;
  }

  async update(id: string, dto: UpdateCinemaDto) {
    await this.findOne(id);
    return this.prisma.cinema.update({
      where: { id },
      data: dto,
      include: { rooms: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.cinema.delete({ where: { id } });
  }

  async findRooms(id: string) {
    await this.findOne(id);
    return this.prisma.room.findMany({
      where: { cinemaId: id },
      orderBy: { createdAt: "desc" },
    });
  }
}
