import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDocumentRecordDto {
  @ApiProperty({ example: 1, description: 'User ID' })
  @IsNumber()
  @IsNotEmpty()
  user_id: number;

  @ApiProperty({ example: 'Transcript', description: 'Document type' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  document_type: string;

  @ApiProperty({ example: '/uploads/transcript.pdf', description: 'File path' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  file_path: string;

  @ApiProperty({
    example: 'Official transcript',
    description: 'Notes',
    required: false,
  })
  @IsString()
  @IsOptional()
  notes?: string;
}

export class UpdateDocumentRecordDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  document_type?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  file_path?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}
