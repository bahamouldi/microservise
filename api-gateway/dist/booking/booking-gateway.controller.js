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
exports.BookingGatewayController = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const swagger_1 = require("@nestjs/swagger");
const rxjs_1 = require("rxjs");
const BOOKING_URL = process.env.BOOKING_SERVICE_URL || "http://localhost:3004/api";
let BookingGatewayController = class BookingGatewayController {
    constructor(http) {
        this.http = http;
    }
    async proxyRoot(req, res) {
        return this.proxy(req, res, `${BOOKING_URL}/bookings`);
    }
    async proxyById(req, res) {
        return this.proxy(req, res, `${BOOKING_URL}/bookings/${req.params.id}`);
    }
    async proxyStatus(req, res) {
        return this.proxy(req, res, `${BOOKING_URL}/bookings/${req.params.id}/status`);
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
            const data = err.response?.data || { message: "Booking service unavailable" };
            return res.status(status).json(data);
        }
    }
};
exports.BookingGatewayController = BookingGatewayController;
__decorate([
    (0, common_1.All)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], BookingGatewayController.prototype, "proxyRoot", null);
__decorate([
    (0, common_1.All)(":id"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], BookingGatewayController.prototype, "proxyById", null);
__decorate([
    (0, common_1.All)(":id/status"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], BookingGatewayController.prototype, "proxyStatus", null);
exports.BookingGatewayController = BookingGatewayController = __decorate([
    (0, swagger_1.ApiTags)("Booking (Gateway)"),
    (0, common_1.Controller)("bookings"),
    __metadata("design:paramtypes", [axios_1.HttpService])
], BookingGatewayController);
//# sourceMappingURL=booking-gateway.controller.js.map