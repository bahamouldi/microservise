import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateRoomDto } from "./dto/create-room.dto";
import { UpdateRoomDto } from "./dto/update-room.dto";

@Injectable()
export class RoomService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateRoomDto) {
    return this.prisma.room.create({
      data: dto,
      include: { cinema: true, sessions: true },
    });
  }

  findAll() {
    return this.prisma.room.findMany({
      include: { cinema: true, sessions: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string) {
    const room = await this.prisma.room.findUnique({
      where: { id },
      include: { cinema: true, sessions: true },
    });
    if (!room) throw new NotFoundException("Salle introuvable");
    return room;
  }

  async update(id: string, dto: UpdateRoomDto) {
    await this.findOne(id);
    return this.prisma.room.update({
      where: { id },
      data: dto,
      include: { cinema: true, sessions: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.room.delete({ where: { id } });
  }

  async findSessions(id: string) {
    await this.findOne(id);
    return this.prisma.session.findMany({
      where: { roomId: id },
      orderBy: { startsAt: "asc" },
    });
  }
}
