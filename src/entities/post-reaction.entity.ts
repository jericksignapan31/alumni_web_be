import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  Unique,
} from 'typeorm';
import { Post } from './post.entity';
import { User } from './user.entity';

@Entity('post_reaction')
@Unique(['post_id', 'user_id']) // Each user can react once per post
export class PostReaction {
  @PrimaryGeneratedColumn()
  reaction_id: number;

  @Column()
  post_id: number;

  @Column()
  user_id: number;

  @Column({ type: 'varchar', length: 50, default: 'heart' })
  reaction_type: string; // heart, like, etc

  @Column({ type: 'boolean', default: false })
  is_active: boolean; // false by default, true when reaction is active

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => Post, (post) => post.reactions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'post_id' })
  post: Post;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;
}
