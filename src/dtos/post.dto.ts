import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({ example: 1, description: 'Campus ID' })
  @IsNumber()
  @IsNotEmpty()
  campus_id: number;

  @ApiProperty({ example: 1, description: 'Author (User) ID' })
  @IsNumber()
  @IsNotEmpty()
  author_id: number;

  @ApiProperty({
    example: 'Welcome to Alumni Network',
    description: 'Post title',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiProperty({
    example: 'This is the post content...',
    description: 'Post content',
  })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({
    example: '/uploads/post-image.jpg',
    description: 'Optional upload path',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  upload_optional?: string;
}

export class UpdatePostDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  title?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  content?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  upload_optional?: string;
}
