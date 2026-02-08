"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilmGatewayController = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const swagger_1 = require("@nestjs/swagger");
const rxjs_1 = require("rxjs");
const FILM_URL = process.env.FILM_SERVICE_URL || "http://localhost:3001/api";
let FilmGatewayController = class FilmGatewayController {
    constructor(http) {
        this.http = http;
    }
    async proxyFilmsRoot(req, res) {
        return this.proxy(req, res, `${FILM_URL}/film`);
    }
    async proxyFilmById(req, res) {
        return this.proxy(req, res, `${FILM_URL}/film/${req.params.id}`);
    }
    async proxyGenresRoot(req, res) {
        return this.proxy(req, res, `${FILM_URL}/genre`);
    }
    async proxyGenreById(req, res) {
        return this.proxy(req, res, `${FILM_URL}/genre/${req.params.id}`);
    }
    async proxy(req, res, url) {
        try {
            const resp = await (0, rxjs_1.firstValueFrom)(this.http.request({
                method: req.method,
                url,
                data: req.body,
                params: req.query,
                headers: {
                    "Content-Type": "application/json",
                    ...(req.headers.authorization
                        ? { Authorization: req.headers.authorization }
                        : {}),
                },
            }));
            return res.status(resp.status).json(resp.data);
        }
        catch (err) {
            const status = err.response?.status || 500;
            const data = err.response?.data || { message: "Film service unavailable" };
            return res.status(status).json(data);
        }
    }
};
exports.FilmGatewayController = FilmGatewayController;
__decorate([
    (0, common_1.All)("films"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], FilmGatewayController.prototype, "proxyFilmsRoot", null);
__decorate([
    (0, common_1.All)("films/:id"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], FilmGatewayController.prototype, "proxyFilmById", null);
__decorate([
    (0, common_1.All)("genres"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], FilmGatewayController.prototype, "proxyGenresRoot", null);
__decorate([
    (0, common_1.All)("genres/:id"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], FilmGatewayController.prototype, "proxyGenreById", null);
exports.FilmGatewayController = FilmGatewayController = __decorate([
    (0, swagger_1.ApiTags)("Film (Gateway)"),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], FilmGatewayController);
//# sourceMappingURL=film-gateway.controller.js.map