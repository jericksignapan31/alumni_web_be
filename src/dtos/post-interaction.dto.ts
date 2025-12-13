import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePostCommentDto {
  @ApiProperty({
    example: 'This is a great post!',
    description: 'Comment content',
  })
  @IsString()
  @IsNotEmpty()
  content: string;
}

export class UpdatePostCommentDto {
  @ApiProperty({
    example: 'Updated comment text',
    description: 'Comment content',
    required: false,
  })
  @IsString()
  @IsOptional()
  content?: string;
}

export class CreatePostReactionDto {
  @ApiProperty({
    example: 'heart',
    description: 'Reaction type (e.g., heart, like)',
    required: false,
  })
  @IsString()
  @IsOptional()
  reaction_type?: string;
}
