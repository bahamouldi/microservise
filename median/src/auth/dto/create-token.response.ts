import { ApiProperty } from "@nestjs/swagger";

export class CreateTokenResponse {
  @ApiProperty()
  accessToken!: string;

  @ApiProperty({ format: "date-time" })
  accessTokenExpiresAt!: Date;

  @ApiProperty()
  refreshToken!: string;

  @ApiProperty({ format: "date-time" })
  refreshTokenExpiresAt!: Date;
}
