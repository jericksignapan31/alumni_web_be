import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from '../entities/post.entity';
import { PostReaction } from '../entities/post-reaction.entity';
import { PostComment } from '../entities/post-comment.entity';
import { PostService } from './post.service';
import { PostController } from './post.controller';
import { StorageModule } from '../storage/storage.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Post, PostReaction, PostComment]),
    StorageModule,
  ],
  controllers: [PostController],
  providers: [PostService],
})
export class PostModule {}
