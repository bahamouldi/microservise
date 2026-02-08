import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateFilmDto } from "./dto/create-film.dto";
import { UpdateFilmDto } from "./dto/update-film.dto";

@Injectable()
export class FilmService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateFilmDto) {
    return this.prisma.film.create({
      data: dto,
      include: { genre: true, actors: true },
    });
  }

  findAll() {
    return this.prisma.film.findMany({
      include: { genre: true, actors: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string) {
    const film = await this.prisma.film.findUnique({
      where: { id },
      include: { genre: true, actors: true },
    });
    if (!film) throw new NotFoundException("Film introuvable");
    return film;
  }

  async update(id: string, dto: UpdateFilmDto) {
    await this.findOne(id);
    return this.prisma.film.update({
      where: { id },
      data: dto,
      include: { genre: true, actors: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.film.delete({ where: { id } });
  }
}
