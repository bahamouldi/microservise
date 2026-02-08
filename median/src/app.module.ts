import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { AccountModule } from "./account/account.module";
import { PrismaModule } from "./prisma/prisma.module";
// supprime ArticlesModule si tu n’en as plus besoin


@Module({
  imports: [PrismaModule,  AuthModule, AccountModule],
})
export class AppModule {}
