import { Injectable } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';

export class HealthCheckResponse {
  @ApiProperty({
    description: 'Status of the API',
    enum: ['ok', 'error'],
    example: 'ok',
  })
  status: 'ok' | 'error';

  @ApiProperty({
    description: 'Current timestamp',
    example: '2025-12-13T12:00:00.000Z',
  })
  timestamp: string;

  @ApiProperty({
    description: 'API version',
    example: '0.0.1',
  })
  version: string;

  @ApiProperty({
    description: 'Environment',
    example: 'development',
  })
  environment: string;
}

@Injectable()
export class AppService {
  getHello(): string {
    return 'Alumni Web API - Backend Service';
  }

  getHealthCheck(): HealthCheckResponse {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: '0.0.1',
      environment: process.env.NODE_ENV || 'development',
    };
  }
}
