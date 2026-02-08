import { HttpService } from "@nestjs/axios";
import { Request, Response } from "express";
export declare class CinemaGatewayController {
    private readonly http;
    constructor(http: HttpService);
    proxyCinemas(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyCinemaById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyCinemaRooms(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyRooms(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyRoomById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyRoomSessions(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxySessions(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxySessionById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    private proxy;
}
