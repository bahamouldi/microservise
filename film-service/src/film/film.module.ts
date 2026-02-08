import { Module } from '@nestjs/common';
import { FilmService } from './film.service';
import { FilmController } from './film.controller';
import { PrismaModule } from "../prisma/prisma.module";

@Module({
   imports: [PrismaModule],
  controllers: [FilmController],
  providers: [FilmService],
})
export class FilmModule {}
