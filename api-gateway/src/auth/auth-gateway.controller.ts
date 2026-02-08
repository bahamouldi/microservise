import {
  All,
  Controller,
  Req,
  Res,
  HttpException,
} from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { ApiTags } from "@nestjs/swagger";
import { Request, Response } from "express";
import { firstValueFrom } from "rxjs";

const AUTH_URL = process.env.AUTH_SERVICE_URL || "http://localhost:3000/api";

@ApiTags("Auth (Gateway)")
@Controller()
export class AuthGatewayController {
  constructor(private readonly http: HttpService) {}

  @All("token")
  async proxyToken(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${AUTH_URL}/token`);
  }

  @All("validate/:accessToken")
  async proxyValidate(@Req() req: Request, @Res() res: Response) {
    const url = `${AUTH_URL}/validate/${req.params.accessToken}`;
    return this.proxy(req, res, url);
  }

  @All("refresh-token/:refreshToken/token")
  async proxyRefresh(@Req() req: Request, @Res() res: Response) {
    const url = `${AUTH_URL}/refresh-token/${req.params.refreshToken}/token`;
    return this.proxy(req, res, url);
  }

  @All("account")
  async proxyAccountRoot(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${AUTH_URL}/account`);
  }

  @All("account/:uid")
  async proxyAccountById(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, `${AUTH_URL}/account/${req.params.uid}`);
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
      const data = err.response?.data || { message: "Auth service unavailable" };
      return res.status(status).json(data);
    }
  }
}
