import { Module } from "@nestjs/common";
import { FilmModule } from "./film/film.module";
import { PrismaModule } from "./prisma/prisma.module";

@Module({
  imports: [PrismaModule, FilmModule],
})
export class AppModule {}

