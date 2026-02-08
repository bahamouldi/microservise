import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { BookingGatewayController } from "./booking-gateway.controller";

@Module({
  imports: [HttpModule],
  controllers: [BookingGatewayController],
})
export class BookingGatewayModule {}
