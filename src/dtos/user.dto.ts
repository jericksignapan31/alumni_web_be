import {
  IsString,
  IsEmail,
  IsNotEmpty,
  MinLength,
  MaxLength,
  IsNumber,
  IsOptional,
  Matches,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterUserDto {
  @ApiProperty({
    example: 'John',
    description: 'User first name',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(100)
  first_name: string;

  @ApiProperty({
    example: 'Doe',
    description: 'User last name',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(100)
  last_name: string;

  @ApiProperty({
    example: 'Michael',
    description: 'User middle name (optional)',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  middle_name?: string;

  @ApiProperty({
    example: 'john@example.com',
    description: 'User email address',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    example: 'Password123!',
    description:
      'Password (min 8 chars, uppercase, lowercase, number, special char)',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
    message:
      'Password must contain uppercase, lowercase, number and special character',
  })
  password: string;

  @ApiProperty({
    example: 1,
    description: 'Campus ID',
  })
  @IsNumber()
  @IsNotEmpty()
  campus_id: number;

  @ApiProperty({
    example: 1,
    description: 'Role ID',
  })
  @IsNumber()
  @IsNotEmpty()
  role_id: number;

  @ApiProperty({
    example: 'Manager',
    description: 'User position (optional)',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(150)
  position?: string;
}

export class LoginUserDto {
  @ApiProperty({
    example: 'john@example.com',
    description: 'User email',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    example: 'Password123!',
    description: 'User password',
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}

export class UpdateUserDto {
  @ApiProperty({
    example: 'Jane',
    required: false,
  })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  first_name?: string;

  @ApiProperty({
    example: 'Smith',
    required: false,
  })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  last_name?: string;

  @ApiProperty({
    example: 'Marie',
    required: false,
  })
  @IsString()
  @MaxLength(100)
  middle_name?: string;

  @ApiProperty({
    example: 'Senior Manager',
    required: false,
  })
  @IsString()
  @MaxLength(150)
  position?: string;
}
