import { Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { randomUUID } from "crypto";
import { CreateTokenRequest } from "./dto/create-token.request";

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  // Durées (comme ta spec)
  private ACCESS_MINUTES = 60;
  private REFRESH_MINUTES = 120;

  private addMinutes(date: Date, minutes: number) {
    return new Date(date.getTime() + minutes * 60_000);
  }

  async createToken(body: CreateTokenRequest) {
    // 1) vérifier login/password
    const account = await this.prisma.account.findUnique({
      where: { login: body.login },
    });

    if (!account) throw new UnauthorizedException("Identifiants non trouvé (paire login / mot de passe inconnue)");
    if (account.password !== body.password) {
      throw new UnauthorizedException("Identifiants non trouvé (paire login / mot de passe inconnue)");
    }

    // 2) générer tokens
    const now = new Date();
    const accessToken = randomUUID();
    const refreshToken = randomUUID();

    const accessTokenExpiresAt = this.addMinutes(now, this.ACCESS_MINUTES);
    const refreshTokenExpiresAt = this.addMinutes(now, this.REFRESH_MINUTES);

    // 3) stocker en DB (table Token)
   await this.prisma.token.create({
  data: {
    accessToken,
    accessTokenExpiresAt,
    refreshToken,
    refreshTokenExpiresAt,
    accountUid: account.uid,
  },
});
    return { accessToken, accessTokenExpiresAt, refreshToken, refreshTokenExpiresAt };
  }

  async refreshToken(refreshToken: string) {
    const tokenRow = await this.prisma.token.findUnique({
      where: { refreshToken },
    });

    if (!tokenRow) throw new NotFoundException("Token invalide ou inexistant");

    const now = new Date();
    if (tokenRow.refreshTokenExpiresAt < now) throw new NotFoundException("Token invalide ou inexistant");

    // force regeneration refresh + access
    const newAccessToken = randomUUID();
    const newRefreshToken = randomUUID();

    const accessTokenExpiresAt = this.addMinutes(now, this.ACCESS_MINUTES);
    const refreshTokenExpiresAt = this.addMinutes(now, this.REFRESH_MINUTES);

    await this.prisma.token.update({
      where: { refreshToken },
      data: {
        accessToken: newAccessToken,
        accessTokenExpiresAt,
        refreshToken: newRefreshToken,
        refreshTokenExpiresAt,
      },
    });

    return {
      accessToken: newAccessToken,
      accessTokenExpiresAt,
      refreshToken: newRefreshToken,
      refreshTokenExpiresAt,
    };
  }

  async validate(accessToken: string) {
    const tokenRow = await this.prisma.token.findUnique({
      where: { accessToken },
      include: { account: { select: { uid: true, login: true, roles: true, status: true } } },
    });

    if (!tokenRow) throw new NotFoundException("Token non trouvé / invalide");

    const now = new Date();
    if (tokenRow.accessTokenExpiresAt < now) throw new NotFoundException("Token non trouvé / invalide");

    return {
      accessToken: tokenRow.accessToken,
      accessTokenExpiresAt: tokenRow.accessTokenExpiresAt,
      account: tokenRow.account,
    };
  }
}
