import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ CORS (important pour Swagger + Angular)
  app.enableCors({
    origin: true,
    credentials: true,
  });

  app.setGlobalPrefix("api");

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle("Film Service API")
    .setVersion("1.0")
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // ✅ Swagger séparé de /api pour éviter conflits
  SwaggerModule.setup("api-docs", app, document);

  await app.listen(3001);
}
bootstrap();

