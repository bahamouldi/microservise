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
exports.AuthGatewayController = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const swagger_1 = require("@nestjs/swagger");
const rxjs_1 = require("rxjs");
const AUTH_URL = process.env.AUTH_SERVICE_URL || "http://localhost:3000/api";
let AuthGatewayController = class AuthGatewayController {
    constructor(http) {
        this.http = http;
    }
    async proxyToken(req, res) {
        return this.proxy(req, res, `${AUTH_URL}/token`);
    }
    async proxyValidate(req, res) {
        const url = `${AUTH_URL}/validate/${req.params.accessToken}`;
        return this.proxy(req, res, url);
    }
    async proxyRefresh(req, res) {
        const url = `${AUTH_URL}/refresh-token/${req.params.refreshToken}/token`;
        return this.proxy(req, res, url);
    }
    async proxyAccountRoot(req, res) {
        return this.proxy(req, res, `${AUTH_URL}/account`);
    }
    async proxyAccountById(req, res) {
        return this.proxy(req, res, `${AUTH_URL}/account/${req.params.uid}`);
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
            const data = err.response?.data || { message: "Auth service unavailable" };
            return res.status(status).json(data);
        }
    }
};
exports.AuthGatewayController = AuthGatewayController;
__decorate([
    (0, common_1.All)("token"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthGatewayController.prototype, "proxyToken", null);
__decorate([
    (0, common_1.All)("validate/:accessToken"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthGatewayController.prototype, "proxyValidate", null);
__decorate([
    (0, common_1.All)("refresh-token/:refreshToken/token"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthGatewayController.prototype, "proxyRefresh", null);
__decorate([
    (0, common_1.All)("account"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthGatewayController.prototype, "proxyAccountRoot", null);
__decorate([
    (0, common_1.All)("account/:uid"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthGatewayController.prototype, "proxyAccountById", null);
exports.AuthGatewayController = AuthGatewayController = __decorate([
    (0, swagger_1.ApiTags)("Auth (Gateway)"),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], AuthGatewayController);
//# sourceMappingURL=auth-gateway.controller.js.map