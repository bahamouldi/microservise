import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { RefreshTokenController } from "./refresh-token.controller";
import { AuthService } from "./auth.service";
import { PrismaModule } from "../prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  controllers: [
    AuthController,
    RefreshTokenController, // 
  ],
  providers: [AuthService],
})
export class AuthModule {}
