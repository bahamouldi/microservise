import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ArticlesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.article.findMany();
  }

  findOne(id: number) {
    return this.prisma.article.findUnique({ where: { id } });
  }

  create(data: any) {
    return this.prisma.article.create({ data });
  }

  update(id: number, data: any) {
    return this.prisma.article.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.article.delete({ where: { id } });
  }
}
