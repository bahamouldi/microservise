import { HttpService } from "@nestjs/axios";
import { Request, Response } from "express";
export declare class BookingGatewayController {
    private readonly http;
    constructor(http: HttpService);
    proxyRoot(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyStatus(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    private proxy;
}
