import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
  Request,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import * as multer from 'multer';
import { PostService } from './post.service';
import { CreatePostDto, UpdatePostDto } from '../dtos/post.dto';
import {
  CreatePostCommentDto,
  UpdatePostCommentDto,
  CreatePostReactionDto,
} from '../dtos/post-interaction.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiConsumes,
} from '@nestjs/swagger';

@ApiTags('Post')
@Controller('post')
export class PostController {
  constructor(private postService: PostService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(
    FileInterceptor('image', {
      storage: multer.memoryStorage(),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
          cb(new Error('Invalid file type'), false);
        } else {
          cb(null, true);
        }
      },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Create a new post with optional image' })
  @ApiResponse({ status: 201, description: 'Post created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(
    @Body() createPostDto: CreatePostDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.postService.create(createPostDto, file);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posts' })
  @ApiResponse({ status: 200, description: 'List of all posts' })
  async findAll() {
    return this.postService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get post by ID' })
  @ApiResponse({ status: 200, description: 'Post found' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  async findOne(@Param('id') id: number) {
    return this.postService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('image', {
      storage: multer.memoryStorage(),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
          cb(new Error('Invalid file type'), false);
        } else {
          cb(null, true);
        }
      },
    }),
  )
  @ApiBearerAuth('access-token')
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Update post with optional new image' })
  @ApiResponse({ status: 200, description: 'Post updated successfully' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(
    @Param('id') id: number,
    @Body() updatePostDto: UpdatePostDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.postService.update(id, updatePostDto, file);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete post' })
  @ApiResponse({ status: 200, description: 'Post deleted successfully' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async delete(@Param('id') id: number) {
    return this.postService.delete(id);
  }

  // Heart Reaction Endpoints
  @Post(':id/react')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add heart reaction to post' })
  @ApiResponse({
    status: 201,
    description: 'Reaction added successfully',
    schema: {
      example: {
        message: 'Reaction added successfully',
        reaction: {
          reaction_id: 1,
          user_id: 1,
          reaction_type: 'heart',
          is_active: true,
          created_at: '2025-12-14T01:00:00.000Z',
        },
        post: { post_id: 1 },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'User already reacted' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async addReaction(
    @Param('id') postId: number,
    @Request() req,
    @Body() reactionDto: CreatePostReactionDto,
  ) {
    return this.postService.addReaction(postId, req.user.user_id, reactionDto);
  }

  @Delete(':id/react')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove heart reaction from post' })
  @ApiResponse({ status: 200, description: 'Reaction removed successfully' })
  @ApiResponse({ status: 404, description: 'Post or reaction not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async removeReaction(@Param('id') postId: number, @Request() req) {
    return this.postService.removeReaction(postId, req.user.user_id);
  }

  @Get(':id/reactions')
  @ApiOperation({ summary: 'Get all reactions for a post' })
  @ApiResponse({ status: 200, description: 'List of reactions' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  async getReactions(@Param('id') postId: number) {
    await this.postService.findOne(postId); // Verify post exists
    return this.postService.getPostReactions(postId);
  }

  // Comment Endpoints
  @Post(':id/comments')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add comment to post' })
  @ApiResponse({ status: 201, description: 'Comment added successfully' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async addComment(
    @Param('id') postId: number,
    @Request() req,
    @Body() commentDto: CreatePostCommentDto,
  ) {
    return this.postService.addComment(postId, req.user.user_id, commentDto);
  }

  @Get(':id/comments')
  @ApiOperation({ summary: 'Get all comments for a post' })
  @ApiResponse({ status: 200, description: 'List of comments' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  async getComments(@Param('id') postId: number) {
    await this.postService.findOne(postId); // Verify post exists
    return this.postService.getPostComments(postId);
  }

  @Put('/comments/:commentId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update comment' })
  @ApiResponse({ status: 200, description: 'Comment updated successfully' })
  @ApiResponse({ status: 404, description: 'Comment not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async updateComment(
    @Param('commentId') commentId: number,
    @Body() commentDto: UpdatePostCommentDto,
  ) {
    return this.postService.updateComment(commentId, commentDto);
  }

  @Delete('/comments/:commentId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete comment' })
  @ApiResponse({ status: 200, description: 'Comment deleted successfully' })
  @ApiResponse({ status: 404, description: 'Comment not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async deleteComment(@Param('commentId') commentId: number, @Request() req) {
    // Get comment to find post ID
    const comment = await this.postService.getPostComments(0); // Will implement comment fetch in service
    return this.postService.removeComment(0, commentId); // Will implement proper post ID lookup
  }
}
