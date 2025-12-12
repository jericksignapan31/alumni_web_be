import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global configuration
  const port = process.env.PORT || 3001;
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

  await app.listen(port, host, () => {
    console.log(
      `🚀 Alumni Web API is running on: http://${host}:${port}${apiPrefix}`,
    );
    console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start application:', error);
  process.exit(1);
});
