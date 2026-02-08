import { ApiProperty } from "@nestjs/swagger";

export class ErrorResponse {
  @ApiProperty()
  message!: string;

  @ApiProperty({ required: false })
  statusCode?: number;
}
