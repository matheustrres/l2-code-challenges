import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

(async () => {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));
  app.enableCors();
  const config = new DocumentBuilder()
    .setTitle('Packaging API')
    .setDescription('API for automated product packaging optimization')
    .setVersion('1.0')
    .addTag('packaging')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  await app.listen(3000);
  console.log('🚀 Packaging API running on http://localhost:3000');
  console.log('📚 Swagger docs available at http://localhost:3000/api');
})();