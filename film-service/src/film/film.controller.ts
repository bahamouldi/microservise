import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { FilmService } from "./film.service";
import { CreateFilmDto } from "./dto/create-film.dto";
import { UpdateFilmDto } from "./dto/update-film.dto";

@ApiTags("Film")
@Controller("film")
export class FilmController {
  constructor(private readonly filmService: FilmService) {}

  @Post()
  create(@Body() dto: CreateFilmDto) {
    return this.filmService.create(dto);
  }

  @Get()
  findAll() {
    return this.filmService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.filmService.findOne(id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateFilmDto) {
    return this.filmService.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.filmService.remove(id);
  }
}
