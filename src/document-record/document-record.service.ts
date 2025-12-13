import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentRecord } from '../entities/document-record.entity';
import {
  CreateDocumentRecordDto,
  UpdateDocumentRecordDto,
} from '../dtos/document-record.dto';

@Injectable()
export class DocumentRecordService {
  constructor(
    @InjectRepository(DocumentRecord)
    private documentRecordRepository: Repository<DocumentRecord>,
  ) {}

  async create(
    createDocumentRecordDto: CreateDocumentRecordDto,
  ): Promise<DocumentRecord> {
    const record = this.documentRecordRepository.create(
      createDocumentRecordDto,
    );
    return await this.documentRecordRepository.save(record);
  }

  async findAll(): Promise<DocumentRecord[]> {
    return await this.documentRecordRepository.find({
      relations: ['user'],
    });
  }

  async findOne(id: number): Promise<DocumentRecord> {
    const record = await this.documentRecordRepository.findOne({
      where: { document_id: id },
      relations: ['user'],
    });
    if (!record) {
      throw new NotFoundException(`Document record with ID ${id} not found`);
    }
    return record;
  }

  async update(
    id: number,
    updateDocumentRecordDto: UpdateDocumentRecordDto,
  ): Promise<DocumentRecord> {
    const record = await this.findOne(id);
    Object.assign(record, updateDocumentRecordDto);
    return await this.documentRecordRepository.save(record);
  }

  async delete(id: number): Promise<{ message: string }> {
    const record = await this.findOne(id);
    await this.documentRecordRepository.delete(id);
    return { message: 'Document record deleted successfully' };
  }
}
