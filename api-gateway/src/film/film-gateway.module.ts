import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { FilmGatewayController } from "./film-gateway.controller";

@Module({
  imports: [HttpModule],
  controllers: [FilmGatewayController],
})
export class FilmGatewayModule {}
