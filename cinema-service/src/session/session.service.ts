import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateSessionDto } from "./dto/create-session.dto";
import { UpdateSessionDto } from "./dto/update-session.dto";

@Injectable()
export class SessionService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateSessionDto) {
    return this.prisma.session.create({
      data: dto,
      include: { room: { include: { cinema: true } } },
    });
  }

  findAll() {
    return this.prisma.session.findMany({
      include: { room: { include: { cinema: true } } },
      orderBy: { startsAt: "asc" },
    });
  }

  findByFilm(filmId: string) {
    return this.prisma.session.findMany({
      where: { filmId },
      include: { room: { include: { cinema: true } } },
      orderBy: { startsAt: "asc" },
    });
  }

  async findOne(id: string) {
    const session = await this.prisma.session.findUnique({
      where: { id },
      include: { room: { include: { cinema: true } } },
    });
    if (!session) throw new NotFoundException("Séance introuvable");
    return session;
  }

  async update(id: string, dto: UpdateSessionDto) {
    await this.findOne(id);
    return this.prisma.session.update({
      where: { id },
      data: dto,
      include: { room: { include: { cinema: true } } },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.session.delete({ where: { id } });
  }
}
