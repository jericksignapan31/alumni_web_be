import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global configuration
  const port = process.env.PORT || 3000;
  const host = process.env.HOST || 'localhost';
  const apiPrefix = process.env.API_PREFIX || '/api';

  // Apply global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Set API prefix
  app.setGlobalPrefix(apiPrefix);

  // Enable CORS for development
  app.enableCors({
    origin: '*',
    credentials: true,
  });

  // Swagger API Documentation
  const config = new DocumentBuilder()
    .setTitle('Alumni Web API')
    .setDescription('Alumni Web Platform Backend API')
    .setVersion('0.0.1')
    .addTag('health', 'Health Check endpoints')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(port, host, () => {
    console.log(
      `🚀 Alumni Web API is running on: http://${host}:${port}${apiPrefix}`,
    );
    console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(
      `📚 Swagger Docs available at: http://${host}:${port}/api/docs`,
    );
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start application:', error);
  process.exit(1);
});
