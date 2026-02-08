import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({ origin: true, credentials: true });
  app.setGlobalPrefix("api");

  const config = new DocumentBuilder()
    .setTitle("API Gateway — Cinema Microservices")
    .setDescription("Point d'entrée unique pour Auth, Film, Cinema, Booking")
    .setVersion("1.0")
    .addBearerAuth()
    .build();

  const doc = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api-docs", app, doc);

  const port = process.env.PORT || 3005;
  await app.listen(port);
  console.log(`🚀 API Gateway running on http://localhost:${port}`);
  console.log(`📚 Swagger: http://localhost:${port}/api-docs`);
}
bootstrap();
