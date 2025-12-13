import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmploymentTracking } from '../entities/employment-tracking.entity';
import { EmploymentTrackingService } from './employment-tracking.service';
import { EmploymentTrackingController } from './employment-tracking.controller';

@Module({
  imports: [TypeOrmModule.forFeature([EmploymentTracking])],
  controllers: [EmploymentTrackingController],
  providers: [EmploymentTrackingService],
})
export class EmploymentTrackingModule {}
