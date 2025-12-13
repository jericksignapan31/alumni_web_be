import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsDateString,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEmploymentTrackingDto {
  @ApiProperty({ example: 1, description: 'User ID' })
  @IsNumber()
  @IsNotEmpty()
  user_id: number;

  @ApiProperty({
    example: 'Employed',
    description: 'Employment status',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  employment_status?: string;

  @ApiProperty({
    example: 'Tech Corp',
    description: 'Company name',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  company_name?: string;

  @ApiProperty({
    example: 'Senior Developer',
    description: 'Position',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  position?: string;

  @ApiProperty({
    example: 'Information Technology',
    description: 'Industry',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  industry?: string;

  @ApiProperty({
    example: '2022-01-15',
    description: 'Start date (YYYY-MM-DD)',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  start_date?: string;

  @ApiProperty({
    example: '2024-12-31',
    description: 'End date (YYYY-MM-DD)',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  end_date?: string;
}

export class UpdateEmploymentTrackingDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  employment_status?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  company_name?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  position?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  industry?: string;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  start_date?: string;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  end_date?: string;
}
