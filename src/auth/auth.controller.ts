import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Request,
  NotFoundException,
  Put,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthService } from './auth.service';
import {
  RegisterUserDto,
  LoginUserDto,
  UpdateProfileDto,
} from '../dtos/user.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { User } from '../entities/user.entity';
import { UserProfile } from '../entities/user-profile.entity';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(UserProfile)
    private profileRepository: Repository<UserProfile>,
  ) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({
    status: 201,
    description: 'User registered successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Email already registered or validation failed',
  })
  async register(@Body() registerUserDto: RegisterUserDto) {
    return this.authService.register(registerUserDto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({
    status: 200,
    description: 'Login successful',
  })
  @ApiResponse({
    status: 401,
    description: 'Invalid email or password',
  })
  async login(@Body() loginUserDto: LoginUserDto) {
    return this.authService.login(loginUserDto);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get authenticated user profile' })
  @ApiResponse({
    status: 200,
    description: 'User profile retrieved',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 404,
    description: 'User not found',
  })
  async getProfile(@Request() req) {
    const user = await this.userRepository.findOne({
      where: { user_id: req.user.user_id },
      relations: ['role', 'campus', 'profile'],
      select: {
        user_id: true,
        first_name: true,
        last_name: true,
        middle_name: true,
        email: true,
        position: true,
        is_verified: true,
        created_at: true,
        updated_at: true,
        role: { role_id: true, role_name: true },
        campus: { campus_id: true, campus_name: true, location: true },
        profile: {
          profile_id: true,
          birthday: true,
          gender: true,
          address: true,
          phone_number: true,
          employment_status: true,
          company_name: true,
          bio: true,
          photo_url: true,
          profile_picture: true,
          cover_photo: true,
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      message: 'Profile retrieved',
      user,
    };
  }

  @Put('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Update authenticated user profile (pictures and info)',
  })
  @ApiResponse({
    status: 200,
    description: 'Profile updated successfully',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: 404,
    description: 'User profile not found',
  })
  async updateProfile(
    @Request() req,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    const userProfile = await this.profileRepository.findOne({
      where: { user_id: req.user.user_id },
    });

    if (!userProfile) {
      throw new NotFoundException('User profile not found');
    }

    // Update profile fields
    if (updateProfileDto.profile_picture !== undefined) {
      userProfile.profile_picture = updateProfileDto.profile_picture;
    }
    if (updateProfileDto.cover_photo !== undefined) {
      userProfile.cover_photo = updateProfileDto.cover_photo;
    }
    if (updateProfileDto.bio !== undefined) {
      userProfile.bio = updateProfileDto.bio;
    }
    if (updateProfileDto.phone_number !== undefined) {
      userProfile.phone_number = updateProfileDto.phone_number;
    }
    if (updateProfileDto.address !== undefined) {
      userProfile.address = updateProfileDto.address;
    }

    try {
      await this.profileRepository.save(userProfile);

      // Also update user fields if provided
      if (updateProfileDto.first_name || updateProfileDto.last_name) {
        const user = await this.userRepository.findOne({
          where: { user_id: req.user.user_id },
        });

        if (user) {
          if (updateProfileDto.first_name) {
            user.first_name = updateProfileDto.first_name;
          }
          if (updateProfileDto.last_name) {
            user.last_name = updateProfileDto.last_name;
          }
          await this.userRepository.save(user);
        }
      }

      // Fetch updated profile with all relations
      const updatedUser = await this.userRepository.findOne({
        where: { user_id: req.user.user_id },
        relations: ['role', 'campus', 'profile'],
        select: {
          user_id: true,
          first_name: true,
          last_name: true,
          middle_name: true,
          email: true,
          position: true,
          is_verified: true,
          created_at: true,
          updated_at: true,
          role: { role_id: true, role_name: true },
          campus: { campus_id: true, campus_name: true, location: true },
          profile: {
            profile_id: true,
            birthday: true,
            gender: true,
            address: true,
            phone_number: true,
            employment_status: true,
            company_name: true,
            bio: true,
            photo_url: true,
            profile_picture: true,
            cover_photo: true,
          },
        },
      });

      return {
        message: 'Profile updated successfully',
        user: updatedUser,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        'Failed to update profile: ' + error.message,
      );
    }
  }
}
