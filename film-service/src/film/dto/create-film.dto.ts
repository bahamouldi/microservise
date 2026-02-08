import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsOptional, IsString, IsUUID, Min } from "class-validator";
import { Type } from "class-transformer";

export class CreateFilmDto {
  @ApiProperty()
  @IsString()
  title!: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 120 })
  @IsInt()
  @Min(1)
  duration!: number;

  @ApiProperty({ required: false, example: "2010-07-16T00:00:00.000Z" })
  @IsOptional()
  @Type(() => Date)
  releaseDate?: Date;

  @ApiProperty({ description: "Genre UUID (v4)" })
  @IsUUID() // 👈 IMPORTANT
  genreId!: string;
}
