import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../entities/user.entity';
import { UserProfile } from '../entities/user-profile.entity';
import { RegisterUserDto, LoginUserDto } from '../dtos/user.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(UserProfile)
    private userProfileRepository: Repository<UserProfile>,
    private jwtService: JwtService,
  ) {}

  async register(registerUserDto: RegisterUserDto) {
    const {
      email,
      password,
      first_name,
      last_name,
      campus_id,
      role_id,
      position,
      middle_name,
    } = registerUserDto;

    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: { email },
    });
    if (existingUser) {
      throw new BadRequestException('Email already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = this.userRepository.create({
      first_name,
      last_name,
      middle_name,
      email,
      password: hashedPassword,
      campus_id,
      role_id,
      position,
      is_verified: false,
    });

    const savedUser = await this.userRepository.save(user);

    // Create user profile
    const userProfile = this.userProfileRepository.create({
      user_id: savedUser.user_id,
    });
    await this.userProfileRepository.save(userProfile);

    // Generate JWT token
    const token = this.jwtService.sign({
      user_id: savedUser.user_id,
      email: savedUser.email,
      role_id: savedUser.role_id,
    });

    return {
      message: 'User registered successfully',
      user: {
        user_id: savedUser.user_id,
        email: savedUser.email,
        first_name: savedUser.first_name,
        last_name: savedUser.last_name,
      },
      token,
    };
  }

  async login(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;

    // Find user
    const user = await this.userRepository.findOne({
      where: { email },
      relations: ['role', 'campus'],
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Generate JWT token
    const token = this.jwtService.sign({
      user_id: user.user_id,
      email: user.email,
      role_id: user.role_id,
    });

    return {
      message: 'Login successful',
      user: {
        user_id: user.user_id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role.role_name,
        campus_id: user.campus_id,
        campus: user.campus.campus_name,
      },
      token,
    };
  }

  async validateToken(token: string) {
    try {
      const decoded = this.jwtService.verify(token);
      return decoded;
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
