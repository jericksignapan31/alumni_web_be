import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { HealthCheckResponse } from './app.service';
import { AppService } from './app.service';

@ApiTags('Health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Welcome endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Welcome message',
    schema: {
      example: 'Alumni Web API - Backend Service',
    },
  })
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({
    status: 200,
    description: 'API health status',
    schema: {
      example: {
        status: 'ok',
        timestamp: '2025-12-13T12:00:00.000Z',
        version: '0.0.1',
        environment: 'development',
      },
    },
  })
  healthCheck(): HealthCheckResponse {
    return this.appService.getHealthCheck();
  }
}
