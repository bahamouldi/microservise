import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { AuthGatewayModule } from "./auth/auth-gateway.module";
import { FilmGatewayModule } from "./film/film-gateway.module";
import { CinemaGatewayModule } from "./cinema/cinema-gateway.module";
import { BookingGatewayModule } from "./booking/booking-gateway.module";

@Module({
  imports: [
    HttpModule.register({ timeout: 10000 }),
    AuthGatewayModule,
    FilmGatewayModule,
    CinemaGatewayModule,
    BookingGatewayModule,
  ],
})
export class AppModule {}
