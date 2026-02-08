import { ApiProperty } from "@nestjs/swagger";
import { IsIn } from "class-validator";

export class UpdateBookingStatusDto {
  @ApiProperty({ enum: ["PENDING", "CONFIRMED", "CANCELED"] })
  @IsIn(["PENDING", "CONFIRMED", "CANCELED"])
  status!: "PENDING" | "CONFIRMED" | "CANCELED";
}
