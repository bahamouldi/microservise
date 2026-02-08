import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { CinemaGatewayController } from "./cinema-gateway.controller";

@Module({
  imports: [HttpModule],
  controllers: [CinemaGatewayController],
})
export class CinemaGatewayModule {}
