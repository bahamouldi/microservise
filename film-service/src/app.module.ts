import { Module } from "@nestjs/common";
import { FilmModule } from "./film/film.module";
import { GenreModule } from "./genre/genre.module";
import { PrismaModule } from "./prisma/prisma.module";

@Module({
  imports: [PrismaModule, FilmModule, GenreModule],
})
export class AppModule {}

