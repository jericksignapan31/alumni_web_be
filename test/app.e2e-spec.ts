import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  const apiPrefix = '/api';

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix(apiPrefix);
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    app.enableCors({
      origin: '*',
      credentials: true,
    });
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Health Checks', () => {
    it('GET / should return welcome message', () => {
      return request(app.getHttpServer())
        .get(apiPrefix)
        .expect(200)
        .expect('Alumni Web API - Backend Service');
    });

    it('GET /health should return health status', () => {
      return request(app.getHttpServer())
        .get(`${apiPrefix}/health`)
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('status');
          expect(res.body).toHaveProperty('timestamp');
          expect(res.body).toHaveProperty('version');
          expect(res.body).toHaveProperty('environment');
          expect(res.body.status).toBe('ok');
        });
    });

    it('Network connectivity test - Verify response times', async () => {
      const start = Date.now();
      await request(app.getHttpServer()).get(`${apiPrefix}/health`).expect(200);
      const duration = Date.now() - start;
      console.log(`🕐 Health check response time: ${duration}ms`);
      expect(duration).toBeLessThan(1000); // Response should be under 1 second
    });
  });
});
