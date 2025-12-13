import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlumniRecord } from '../entities/alumni-record.entity';
import { AlumniRecordService } from './alumni-record.service';
import { AlumniRecordController } from './alumni-record.controller';

@Module({
  imports: [TypeOrmModule.forFeature([AlumniRecord])],
  controllers: [AlumniRecordController],
  providers: [AlumniRecordService],
})
export class AlumniRecordModule {}
