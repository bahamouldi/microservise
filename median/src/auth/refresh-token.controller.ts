import { Controller, Param, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { CreateTokenResponse } from "./dto/create-token.response";
import { ErrorResponse } from "./dto/error.response";

@ApiTags("Refresh token")
@Controller("refresh-token")
export class RefreshTokenController {
  constructor(private readonly authService: AuthService) {}

  @Post(":refreshToken/token")
  @ApiOperation({
    summary: "Création d'un access token à partir d'un refresh token",
  })
  @ApiParam({
    name: "refreshToken",
    description: "Refresh token à consommer",
  })
  @ApiResponse({
    status: 201,
    description: "Création avec succès des nouveaux tokens",
    type: CreateTokenResponse,
  })
  @ApiResponse({
    status: 404,
    description: "Token invalide ou inexistant",
    type: ErrorResponse,
  })
  @ApiBearerAuth()
  refresh(@Param("refreshToken") refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }
}
