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
exports.CinemaGatewayController = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const swagger_1 = require("@nestjs/swagger");
const rxjs_1 = require("rxjs");
const CINEMA_URL = process.env.CINEMA_SERVICE_URL || "http://localhost:3002/api";
let CinemaGatewayController = class CinemaGatewayController {
    constructor(http) {
        this.http = http;
    }
    async proxyCinemas(req, res) {
        return this.proxy(req, res, `${CINEMA_URL}/cinemas`);
    }
    async proxyCinemaById(req, res) {
        return this.proxy(req, res, `${CINEMA_URL}/cinemas/${req.params.id}`);
    }
    async proxyCinemaRooms(req, res) {
        return this.proxy(req, res, `${CINEMA_URL}/cinemas/${req.params.id}/rooms`);
    }
    async proxyRooms(req, res) {
        return this.proxy(req, res, `${CINEMA_URL}/rooms`);
    }
    async proxyRoomById(req, res) {
        return this.proxy(req, res, `${CINEMA_URL}/rooms/${req.params.id}`);
    }
    async proxyRoomSessions(req, res) {
        return this.proxy(req, res, `${CINEMA_URL}/rooms/${req.params.id}/sessions`);
    }
    async proxySessions(req, res) {
        const qs = req.query.filmId ? `?filmId=${req.query.filmId}` : "";
        return this.proxy(req, res, `${CINEMA_URL}/sessions${qs}`);
    }
    async proxySessionById(req, res) {
        return this.proxy(req, res, `${CINEMA_URL}/sessions/${req.params.id}`);
    }
    async proxy(req, res, url) {
        try {
            const resp = await (0, rxjs_1.firstValueFrom)(this.http.request({
                method: req.method,
                url,
                data: req.body,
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
            const data = err.response?.data || { message: "Cinema service unavailable" };
            return res.status(status).json(data);
        }
    }
};
exports.CinemaGatewayController = CinemaGatewayController;
__decorate([
    (0, common_1.All)("cinemas"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CinemaGatewayController.prototype, "proxyCinemas", null);
__decorate([
    (0, common_1.All)("cinemas/:id"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CinemaGatewayController.prototype, "proxyCinemaById", null);
__decorate([
    (0, common_1.All)("cinemas/:id/rooms"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CinemaGatewayController.prototype, "proxyCinemaRooms", null);
__decorate([
    (0, common_1.All)("rooms"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CinemaGatewayController.prototype, "proxyRooms", null);
__decorate([
    (0, common_1.All)("rooms/:id"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CinemaGatewayController.prototype, "proxyRoomById", null);
__decorate([
    (0, common_1.All)("rooms/:id/sessions"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CinemaGatewayController.prototype, "proxyRoomSessions", null);
__decorate([
    (0, common_1.All)("sessions"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CinemaGatewayController.prototype, "proxySessions", null);
__decorate([
    (0, common_1.All)("sessions/:id"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CinemaGatewayController.prototype, "proxySessionById", null);
exports.CinemaGatewayController = CinemaGatewayController = __decorate([
    (0, swagger_1.ApiTags)("Cinema (Gateway)"),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], CinemaGatewayController);
//# sourceMappingURL=cinema-gateway.controller.js.map