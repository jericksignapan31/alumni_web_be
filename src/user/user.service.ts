import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { UserProfile } from '../entities/user-profile.entity';
import { UpdateUserDto } from '../dtos/user.dto';
import { UpdateUserProfileDto } from '../dtos/user-profile.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(UserProfile)
    private userProfileRepository: Repository<UserProfile>,
  ) {}

  async findAll(): Promise<User[]> {
    return await this.userRepository.find({
      relations: ['campus', 'role', 'profile'],
      select: {
        user_id: true,
        first_name: true,
        last_name: true,
        middle_name: true,
        email: true,
        position: true,
        is_verified: true,
        created_at: true,
      },
    });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { user_id: id },
      relations: ['campus', 'role', 'profile'],
      select: {
        user_id: true,
        first_name: true,
        last_name: true,
        middle_name: true,
        email: true,
        position: true,
        is_verified: true,
        created_at: true,
      },
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    Object.assign(user, updateUserDto);
    return await this.userRepository.save(user);
  }

  async updateProfile(
    id: number,
    updateProfileDto: UpdateUserProfileDto,
  ): Promise<UserProfile> {
    const profile = await this.userProfileRepository.findOne({
      where: { user_id: id },
    });
    if (!profile) {
      throw new NotFoundException(`Profile for user ID ${id} not found`);
    }
    Object.assign(profile, updateProfileDto);
    return await this.userProfileRepository.save(profile);
  }

  async getProfile(id: number): Promise<UserProfile> {
    const profile = await this.userProfileRepository.findOne({
      where: { user_id: id },
      relations: ['user'],
    });
    if (!profile) {
      throw new NotFoundException(`Profile for user ID ${id} not found`);
    }
    return profile;
  }

  async delete(id: number): Promise<{ message: string }> {
    const user = await this.findOne(id);
    await this.userRepository.delete(id);
    return { message: 'User deleted successfully' };
  }
}
