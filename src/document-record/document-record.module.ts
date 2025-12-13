import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocumentRecord } from '../entities/document-record.entity';
import { DocumentRecordService } from './document-record.service';
import { DocumentRecordController } from './document-record.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DocumentRecord])],
  controllers: [DocumentRecordController],
  providers: [DocumentRecordService],
})
export class DocumentRecordModule {}
