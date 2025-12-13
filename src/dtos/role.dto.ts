import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRoleDto {
  @ApiProperty({
    example: 'admin',
    description: 'Role name',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(50)
  role_name: string;

  @ApiProperty({
    example: 'Administrator with full access',
    description: 'Role description',
    required: false,
  })
  @IsString()
  @MaxLength(255)
  description?: string;
}

export class UpdateRoleDto {
  @ApiProperty({
    example: 'moderator',
    required: false,
  })
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  role_name?: string;

  @ApiProperty({
    example: 'Content moderator',
    required: false,
  })
  @IsString()
  @MaxLength(255)
  description?: string;
}
