import { Controller, Get } from '@nestjs/common';
import type { HealthCheckResponse } from './app.service';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  healthCheck(): HealthCheckResponse {
    return this.appService.getHealthCheck();
  }
}
