import { All, Controller, Req, Res } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { ApiTags } from "@nestjs/swagger";
import { Request, Response } from "express";
import { firstValueFrom } from "rxjs";

const CINEMA_URL = process.env.CINEMA_SERVICE_URL || "http://localhost:3002/api";

@ApiTags("Cinema (Gateway)")
@Controller()
export class CinemaGatewayController {
  constructor(private readonly http: HttpService) {}

  // ── Cinemas ──
  @All("cinemas")
  async proxyCinemas(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${CINEMA_URL}/cinemas`);
  }

  @All("cinemas/:id")
  async proxyCinemaById(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${CINEMA_URL}/cinemas/${req.params.id}`);
  }

  @All("cinemas/:id/rooms")
  async proxyCinemaRooms(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${CINEMA_URL}/cinemas/${req.params.id}/rooms`);
  }

  // ── Rooms ──
  @All("rooms")
  async proxyRooms(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${CINEMA_URL}/rooms`);
  }

  @All("rooms/:id")
  async proxyRoomById(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${CINEMA_URL}/rooms/${req.params.id}`);
  }

  @All("rooms/:id/sessions")
  async proxyRoomSessions(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${CINEMA_URL}/rooms/${req.params.id}/sessions`);
  }

  // ── Sessions ──
  @All("sessions")
  async proxySessions(@Req() req: Request, @Res() res: Response) {
    const qs = req.query.filmId ? `?filmId=${req.query.filmId}` : "";
    return this.proxy(req, res, `${CINEMA_URL}/sessions${qs}`);
  }

  @All("sessions/:id")
  async proxySessionById(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${CINEMA_URL}/sessions/${req.params.id}`);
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
      const data = err.response?.data || { message: "Cinema service unavailable" };
      return res.status(status).json(data);
    }
  }
}
