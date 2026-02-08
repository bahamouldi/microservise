import { HttpService } from "@nestjs/axios";
import { Request, Response } from "express";
export declare class AuthGatewayController {
    private readonly http;
    constructor(http: HttpService);
    proxyToken(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyValidate(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyRefresh(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyAccountRoot(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyAccountById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    private proxy;
}
