import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDate, IsNumber, IsString, IsUUID, Min } from "class-validator";

export class CreateSessionDto {
  @ApiProperty({ example: "2026-02-10T18:30:00.000Z" })
  @Type(() => Date)
  @IsDate()
  startsAt!: Date;

  @ApiProperty({ example: 12.5 })
  @IsNumber()
  @Min(0)
  price!: number;

  @ApiProperty({ description: "Film id from Film microservice" })
  @IsString()
  filmId!: string;

  @ApiProperty({ description: "Room id" })
  @IsUUID()
  roomId!: string;
}
