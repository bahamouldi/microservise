import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { CreateTokenRequest } from "./dto/create-token.request";
import { CreateTokenResponse } from "./dto/create-token.response";
import { TokenResponse } from "./dto/token.response";
import { ErrorResponse } from "./dto/error.response";

@ApiTags("Access token")
@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("token")
  @ApiOperation({ summary: "Création d'un token de connection" })
  @ApiBody({ type: CreateTokenRequest })
  @ApiResponse({ status: 201, description: "Création avec succès des tokens", type: CreateTokenResponse })
  @ApiResponse({ status: 404, description: "Identifiants non trouvé (paire login / mot de passe inconnue)", type: ErrorResponse })
  create(@Body() body: CreateTokenRequest) {
    return this.authService.createToken(body);
  }

  @Post("refresh-token/:refreshToken/token")
  @ApiOperation({ summary: "Création d'un access token à partir d'un refresh token." })
  @ApiParam({ name: "refreshToken", description: "Refresh token à consommer" })
  @ApiResponse({ status: 201, description: "Création avec succès des nouveaux tokens", type: CreateTokenResponse })
  @ApiResponse({ status: 404, description: "Token invalide ou inexistant", type: ErrorResponse })
  refresh(@Param("refreshToken") refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }

  @Get("validate/:accessToken")
  @ApiOperation({ summary: "Confirme la validité d'un access token" })
  @ApiParam({ name: "accessToken", description: "L'access token à valider" })
  @ApiResponse({ status: 200, description: "Renvoie l'access token d'un utilisateur", type: TokenResponse })
  @ApiResponse({ status: 404, description: "Token non trouvé / invalide", type: ErrorResponse })
  validate(@Param("accessToken") accessToken: string) {
    return this.authService.validate(accessToken);
  }
}
