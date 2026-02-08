"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const auth_gateway_module_1 = require("./auth/auth-gateway.module");
const film_gateway_module_1 = require("./film/film-gateway.module");
const cinema_gateway_module_1 = require("./cinema/cinema-gateway.module");
const booking_gateway_module_1 = require("./booking/booking-gateway.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            axios_1.HttpModule.register({ timeout: 10000 }),
            auth_gateway_module_1.AuthGatewayModule,
            film_gateway_module_1.FilmGatewayModule,
            cinema_gateway_module_1.CinemaGatewayModule,
            booking_gateway_module_1.BookingGatewayModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map