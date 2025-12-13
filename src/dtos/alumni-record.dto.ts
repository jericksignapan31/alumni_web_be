import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsDecimal,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAlumniRecordDto {
  @ApiProperty({ example: 1, description: 'User ID' })
  @IsNumber()
  @IsNotEmpty()
  user_id: number;

  @ApiProperty({ example: '2020-001234', description: 'Student ID number' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  student_id_number: string;

  @ApiProperty({
    example: 'Bachelor of Science',
    description: 'Course',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  course?: string;

  @ApiProperty({
    example: 'Computer Science',
    description: 'Major',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  major?: string;

  @ApiProperty({
    example: 'Engineering',
    description: 'Department',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  department?: string;

  @ApiProperty({ example: 2018, description: 'Year started', required: false })
  @IsNumber()
  @IsOptional()
  year_started?: number;

  @ApiProperty({
    example: 2022,
    description: 'Year graduated',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  year_graduated?: number;

  @ApiProperty({ example: 3.85, description: 'GWA', required: false })
  @IsOptional()
  gwa?: number;

  @ApiProperty({
    example: 'Graduated',
    description: 'Academic status',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  academic_status?: string;

  @ApiProperty({
    example: "Dean's Lister",
    description: 'Awards',
    required: false,
  })
  @IsString()
  @IsOptional()
  awards?: string;
}

export class UpdateAlumniRecordDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  course?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  major?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  department?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  year_started?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  year_graduated?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  gwa?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  academic_status?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  awards?: string;
}
