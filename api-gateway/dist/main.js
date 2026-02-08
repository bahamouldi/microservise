"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({ origin: true, credentials: true });
    app.setGlobalPrefix("api");
    const config = new swagger_1.DocumentBuilder()
        .setTitle("API Gateway — Cinema Microservices")
        .setDescription("Point d'entrée unique pour Auth, Film, Cinema, Booking")
        .setVersion("1.0")
        .addBearerAuth()
        .build();
    const doc = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup("api-docs", app, doc);
    const port = process.env.PORT || 3005;
    await app.listen(port);
    console.log(`🚀 API Gateway running on http://localhost:${port}`);
    console.log(`📚 Swagger: http://localhost:${port}/api-docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map