import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmploymentTracking } from '../entities/employment-tracking.entity';
import {
  CreateEmploymentTrackingDto,
  UpdateEmploymentTrackingDto,
} from '../dtos/employment-tracking.dto';

@Injectable()
export class EmploymentTrackingService {
  constructor(
    @InjectRepository(EmploymentTracking)
    private employmentTrackingRepository: Repository<EmploymentTracking>,
  ) {}

  async create(
    createEmploymentTrackingDto: CreateEmploymentTrackingDto,
  ): Promise<EmploymentTracking> {
    const record = this.employmentTrackingRepository.create(
      createEmploymentTrackingDto,
    );
    return await this.employmentTrackingRepository.save(record);
  }

  async findAll(): Promise<EmploymentTracking[]> {
    return await this.employmentTrackingRepository.find({
      relations: ['user'],
    });
  }

  async findOne(id: number): Promise<EmploymentTracking> {
    const record = await this.employmentTrackingRepository.findOne({
      where: { employment_id: id },
      relations: ['user'],
    });
    if (!record) {
      throw new NotFoundException(
        `Employment tracking record with ID ${id} not found`,
      );
    }
    return record;
  }

  async update(
    id: number,
    updateEmploymentTrackingDto: UpdateEmploymentTrackingDto,
  ): Promise<EmploymentTracking> {
    const record = await this.findOne(id);
    Object.assign(record, updateEmploymentTrackingDto);
    return await this.employmentTrackingRepository.save(record);
  }

  async delete(id: number): Promise<{ message: string }> {
    const record = await this.findOne(id);
    await this.employmentTrackingRepository.delete(id);
    return { message: 'Employment tracking record deleted successfully' };
  }
}
