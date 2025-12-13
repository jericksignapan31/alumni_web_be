import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AlumniRecord } from '../entities/alumni-record.entity';
import {
  CreateAlumniRecordDto,
  UpdateAlumniRecordDto,
} from '../dtos/alumni-record.dto';

@Injectable()
export class AlumniRecordService {
  constructor(
    @InjectRepository(AlumniRecord)
    private alumniRecordRepository: Repository<AlumniRecord>,
  ) {}

  async create(
    createAlumniRecordDto: CreateAlumniRecordDto,
  ): Promise<AlumniRecord> {
    const record = this.alumniRecordRepository.create(createAlumniRecordDto);
    return await this.alumniRecordRepository.save(record);
  }

  async findAll(): Promise<AlumniRecord[]> {
    return await this.alumniRecordRepository.find({
      relations: ['user'],
    });
  }

  async findOne(id: number): Promise<AlumniRecord> {
    const record = await this.alumniRecordRepository.findOne({
      where: { record_id: id },
      relations: ['user'],
    });
    if (!record) {
      throw new NotFoundException(`Alumni record with ID ${id} not found`);
    }
    return record;
  }

  async update(
    id: number,
    updateAlumniRecordDto: UpdateAlumniRecordDto,
  ): Promise<AlumniRecord> {
    const record = await this.findOne(id);
    Object.assign(record, updateAlumniRecordDto);
    return await this.alumniRecordRepository.save(record);
  }

  async delete(id: number): Promise<{ message: string }> {
    const record = await this.findOne(id);
    await this.alumniRecordRepository.delete(id);
    return { message: 'Alumni record deleted successfully' };
  }
}
