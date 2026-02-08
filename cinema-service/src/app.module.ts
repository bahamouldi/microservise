import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "./prisma/prisma.module";
import { CinemaModule } from "./cinema/cinema.module";
import { RoomModule } from "./room/room.module";
import { SessionModule } from "./session/session.module";

@Module({
 imports: [PrismaModule, CinemaModule, RoomModule, SessionModule],
  
})
export class AppModule {}
