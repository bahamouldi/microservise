import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class CreateCinemaDto {
  @ApiProperty({ example: "Cinema Central" })
  @IsString()
  name!: string;

  @ApiProperty({ required: false, example: "Centre ville" })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ required: false, example: "Tunis" })
  @IsOptional()
  @IsString()
  city?: string;
}
