import { Injectable } from '@nestjs/common';

export interface HealthCheckResponse {
  status: 'ok' | 'error';
  timestamp: string;
  version: string;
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
