import { All, Controller, Req, Res } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { ApiTags } from "@nestjs/swagger";
import { Request, Response } from "express";
import { firstValueFrom } from "rxjs";

const BOOKING_URL = process.env.BOOKING_SERVICE_URL || "http://localhost:3004/api";

@ApiTags("Booking (Gateway)")
@Controller("bookings")
export class BookingGatewayController {
  constructor(private readonly http: HttpService) {}

  @All()
  async proxyRoot(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${BOOKING_URL}/bookings`);
  }

  @All(":id")
  async proxyById(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${BOOKING_URL}/bookings/${req.params.id}`);
  }

  @All(":id/status")
  async proxyStatus(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${BOOKING_URL}/bookings/${req.params.id}/status`);
  }

  private async proxy(req: Request, res: Response, url: string) {
    try {
      const resp = await firstValueFrom(
        this.http.request({
          method: req.method as any,
          url,
          data: req.body,
          headers: {
            "Content-Type": "application/json",
            ...(req.headers.authorization
              ? { Authorization: req.headers.authorization }
              : {}),
          },
        }),
      );
      return res.status(resp.status).json(resp.data);
    } catch (err: any) {
      const status = err.response?.status || 500;
      const data = err.response?.data || { message: "Booking service unavailable" };
      return res.status(status).json(data);
    }
  }
}
