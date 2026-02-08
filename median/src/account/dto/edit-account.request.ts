import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsOptional, IsString } from "class-validator";

export class EditAccountRequest {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  login?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  password?: string;

  @ApiProperty({ type: [String], required: false })
  @IsOptional()
  @IsArray()
  roles?: string[];

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  status?: string;
}
