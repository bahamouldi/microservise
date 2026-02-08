import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateGenreDto } from "./dto/create-genre.dto";

@Injectable()
export class GenreService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateGenreDto) {
    return this.prisma.genre.create({ data: dto, include: { films: true } });
  }

  findAll() {
    return this.prisma.genre.findMany({ include: { films: true }, orderBy: { name: "asc" } });
  }

  async findOne(id: string) {
    const genre = await this.prisma.genre.findUnique({ where: { id }, include: { films: true } });
    if (!genre) throw new NotFoundException("Genre introuvable");
    return genre;
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.genre.delete({ where: { id } });
  }
}
