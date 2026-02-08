import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsArray, IsNumber, IsUUID, Min, ValidateNested } from "class-validator";

class CreateTicketDto {
  @ApiProperty()
  @IsUUID()
  seatId!: string;

  @ApiProperty({ example: 12.5 })
  @IsNumber()
  @Min(0)
  price!: number;
}

export class CreateBookingDto {
  @ApiProperty()
  @IsUUID()
  userId!: string;

  @ApiProperty()
  @IsUUID()
  sessionId!: string;

  @ApiProperty({ type: [CreateTicketDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateTicketDto)
  tickets!: CreateTicketDto[];
}
