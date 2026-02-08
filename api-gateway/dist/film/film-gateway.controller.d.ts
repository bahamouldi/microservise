import { HttpService } from "@nestjs/axios";
import { Request, Response } from "express";
export declare class FilmGatewayController {
    private readonly http;
    constructor(http: HttpService);
    proxyFilmsRoot(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyFilmById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyGenresRoot(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    proxyGenreById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    private proxy;
}
