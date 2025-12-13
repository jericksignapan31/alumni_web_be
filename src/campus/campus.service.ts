import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Campus } from '../entities/campus.entity';
import { CreateCampusDto, UpdateCampusDto } from '../dtos/campus.dto';

@Injectable()
export class CampusService {
  constructor(
    @InjectRepository(Campus)
    private campusRepository: Repository<Campus>,
  ) {}

  async create(createCampusDto: CreateCampusDto): Promise<Campus> {
    const campus = this.campusRepository.create(createCampusDto);
    return await this.campusRepository.save(campus);
  }

  async findAll(): Promise<Campus[]> {
    return await this.campusRepository.find({ relations: ['users'] });
  }

  async findOne(id: number): Promise<Campus> {
    const campus = await this.campusRepository.findOne({
      where: { campus_id: id },
      relations: ['users'],
    });
    if (!campus) {
      throw new NotFoundException(`Campus with ID ${id} not found`);
    }
    return campus;
  }

  async update(id: number, updateCampusDto: UpdateCampusDto): Promise<Campus> {
    const campus = await this.findOne(id);
    Object.assign(campus, updateCampusDto);
    return await this.campusRepository.save(campus);
  }

  async delete(id: number): Promise<{ message: string }> {
    const campus = await this.findOne(id);
    if (campus.users && campus.users.length > 0) {
      throw new BadRequestException('Cannot delete campus with existing users');
    }
    await this.campusRepository.delete(id);
    return { message: 'Campus deleted successfully' };
  }
}
