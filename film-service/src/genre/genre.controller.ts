import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { GenreService } from "./genre.service";
import { CreateGenreDto } from "./dto/create-genre.dto";

@ApiTags("Genre")
@Controller("genre")
export class GenreController {
  constructor(private readonly genreService: GenreService) {}

  @Post()
  create(@Body() dto: CreateGenreDto) {
    return this.genreService.create(dto);
  }

  @Get()
  findAll() {
    return this.genreService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.genreService.findOne(id);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.genreService.remove(id);
  }
}
