import { All, Controller, Req, Res } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { ApiTags } from "@nestjs/swagger";
import { Request, Response } from "express";
import { firstValueFrom } from "rxjs";

const FILM_URL = process.env.FILM_SERVICE_URL || "http://localhost:3001/api";

@ApiTags("Film (Gateway)")
@Controller()
export class FilmGatewayController {
  constructor(private readonly http: HttpService) {}

  @All("films")
  async proxyFilmsRoot(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${FILM_URL}/film`);
  }

  @All("films/:id")
  async proxyFilmById(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${FILM_URL}/film/${req.params.id}`);
  }

  @All("genres")
  async proxyGenresRoot(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${FILM_URL}/genre`);
  }

  @All("genres/:id")
  async proxyGenreById(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${FILM_URL}/genre/${req.params.id}`);
  }

  private async proxy(req: Request, res: Response, url: string) {
    try {
      const resp = await firstValueFrom(
        this.http.request({
          method: req.method as any,
          url,
          data: req.body,
          params: req.query,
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
      const data = err.response?.data || { message: "Film service unavailable" };
      return res.status(status).json(data);
    }
  }
}
