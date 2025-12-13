import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { PostReaction } from '../entities/post-reaction.entity';
import { PostComment } from '../entities/post-comment.entity';
import { CreatePostDto, UpdatePostDto } from '../dtos/post.dto';
import {
  CreatePostCommentDto,
  UpdatePostCommentDto,
  CreatePostReactionDto,
} from '../dtos/post-interaction.dto';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private postRepository: Repository<Post>,
    @InjectRepository(PostReaction)
    private reactionRepository: Repository<PostReaction>,
    @InjectRepository(PostComment)
    private commentRepository: Repository<PostComment>,
  ) {}

  async create(createPostDto: CreatePostDto): Promise<Post> {
    const post = this.postRepository.create({
      ...createPostDto,
      heart_count: 0,
      comment_count: 0,
    });
    return await this.postRepository.save(post);
  }

  async findAll(): Promise<Post[]> {
    return await this.postRepository.find({
      relations: ['campus', 'author', 'reactions', 'comments'],
      order: { created_at: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Post> {
    const post = await this.postRepository.findOne({
      where: { post_id: id },
      relations: ['campus', 'author', 'reactions', 'comments'],
    });
    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
    return post;
  }

  async update(id: number, updatePostDto: UpdatePostDto): Promise<Post> {
    const post = await this.findOne(id);
    Object.assign(post, updatePostDto);
    return await this.postRepository.save(post);
  }

  async delete(id: number): Promise<{ message: string }> {
    const post = await this.findOne(id);
    await this.postRepository.delete(id);
    return { message: 'Post deleted successfully' };
  }

  // Heart Reaction Methods
  async addReaction(
    postId: number,
    userId: number,
    reactionDto: CreatePostReactionDto,
  ): Promise<{ message: string; post: Post }> {
    const post = await this.findOne(postId);

    const existingReaction = await this.reactionRepository.findOne({
      where: { post_id: postId, user_id: userId },
    });

    if (existingReaction) {
      throw new BadRequestException('User already reacted to this post');
    }

    const reaction = this.reactionRepository.create({
      post_id: postId,
      user_id: userId,
      reaction_type: reactionDto.reaction_type || 'heart',
    });

    await this.reactionRepository.save(reaction);
    post.heart_count += 1;
    await this.postRepository.save(post);

    const updatedPost = await this.findOne(postId);
    return { message: 'Reaction added successfully', post: updatedPost };
  }

  async removeReaction(
    postId: number,
    userId: number,
  ): Promise<{ message: string; post: Post }> {
    const post = await this.findOne(postId);

    const reaction = await this.reactionRepository.findOne({
      where: { post_id: postId, user_id: userId },
    });

    if (!reaction) {
      throw new NotFoundException('User has not reacted to this post');
    }

    await this.reactionRepository.delete(reaction.reaction_id);
    post.heart_count = Math.max(0, post.heart_count - 1);
    await this.postRepository.save(post);

    const updatedPost = await this.findOne(postId);
    return { message: 'Reaction removed successfully', post: updatedPost };
  }

  // Comment Methods
  async addComment(
    postId: number,
    authorId: number,
    commentDto: CreatePostCommentDto,
  ): Promise<{ message: string; post: Post }> {
    const post = await this.findOne(postId);

    const comment = this.commentRepository.create({
      post_id: postId,
      author_id: authorId,
      content: commentDto.content,
    });

    await this.commentRepository.save(comment);
    post.comment_count += 1;
    await this.postRepository.save(post);

    const updatedPost = await this.findOne(postId);
    return { message: 'Comment added successfully', post: updatedPost };
  }

  async removeComment(
    postId: number,
    commentId: number,
  ): Promise<{ message: string; post: Post }> {
    const post = await this.findOne(postId);

    const comment = await this.commentRepository.findOne({
      where: { comment_id: commentId, post_id: postId },
    });

    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    await this.commentRepository.delete(commentId);
    post.comment_count = Math.max(0, post.comment_count - 1);
    await this.postRepository.save(post);

    const updatedPost = await this.findOne(postId);
    return { message: 'Comment deleted successfully', post: updatedPost };
  }

  async updateComment(
    commentId: number,
    commentDto: UpdatePostCommentDto,
  ): Promise<PostComment> {
    const comment = await this.commentRepository.findOne({
      where: { comment_id: commentId },
    });

    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    Object.assign(comment, commentDto);
    return await this.commentRepository.save(comment);
  }

  async getPostComments(postId: number): Promise<PostComment[]> {
    return await this.commentRepository.find({
      where: { post_id: postId },
      relations: ['author'],
      order: { created_at: 'DESC' },
    });
  }

  async getPostReactions(postId: number): Promise<PostReaction[]> {
    return await this.reactionRepository.find({
      where: { post_id: postId },
      relations: ['user'],
      order: { created_at: 'DESC' },
    });
  }
}
