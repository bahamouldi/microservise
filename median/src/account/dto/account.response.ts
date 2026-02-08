import { ApiProperty } from "@nestjs/swagger";

export class AccountResponse {
  @ApiProperty()
  uid: string;

  @ApiProperty()
  login: string;

  @ApiProperty({ type: [String] })
  roles: string[];

  @ApiProperty()
  status: string;

  @ApiProperty({ format: "date-time" })
  createdAt: Date;

  @ApiProperty({ format: "date-time" })
  updatedAt: Date;
}
