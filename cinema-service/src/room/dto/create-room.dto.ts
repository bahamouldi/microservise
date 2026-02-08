import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsString, IsUUID, Min } from "class-validator";

export class CreateRoomDto {
  @ApiProperty({ example: "Salle 1" })
  @IsString()
  name!: string;

  @ApiProperty({ example: 120 })
  @IsInt()
  @Min(1)
  capacity!: number;

  @ApiProperty({ description: "Cinema id" })
  @IsUUID()
  cinemaId!: string;
}
