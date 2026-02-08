import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { CinemaService } from "./cinema.service";
import { CreateCinemaDto } from "./dto/create-cinema.dto";
import { UpdateCinemaDto } from "./dto/update-cinema.dto";

@ApiTags("Cinema")
@Controller("cinemas")
export class CinemaController {
  constructor(private readonly cinemaService: CinemaService) {}

  @Post()
  create(@Body() dto: CreateCinemaDto) {
    return this.cinemaService.create(dto);
  }

  @Get()
  findAll() {
    return this.cinemaService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.cinemaService.findOne(id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateCinemaDto) {
    return this.cinemaService.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.cinemaService.remove(id);
  }

  @Get(":id/rooms")
  findRooms(@Param("id") id: string) {
    return this.cinemaService.findRooms(id);
  }
}
