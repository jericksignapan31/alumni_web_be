import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCampusDto {
  @ApiProperty({
    example: 'Main Campus',
    description: 'Campus name',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(100)
  campus_name: string;

  @ApiProperty({
    example: '123 University Avenue, City, State',
    description: 'Campus location',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  @MaxLength(255)
  location: string;
}

export class UpdateCampusDto {
  @ApiProperty({
    example: 'North Campus',
    required: false,
  })
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  campus_name?: string;

  @ApiProperty({
    example: '456 North Street, City, State',
    required: false,
  })
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  location?: string;
}
