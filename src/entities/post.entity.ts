import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Campus } from './campus.entity';
import { User } from './user.entity';
import { PostReaction } from './post-reaction.entity';
import { PostComment } from './post-comment.entity';

@Entity('post')
export class Post {
  @PrimaryGeneratedColumn()
  post_id: number;

  @Column()
  campus_id: number;

  @Column()
  author_id: number;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  upload_optional: string;

  @Column({ type: 'int', default: 0 })
  heart_count: number;

  @Column({ type: 'int', default: 0 })
  comment_count: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Campus)
  @JoinColumn({ name: 'campus_id' })
  campus: Campus;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'author_id' })
  author: User;

  @OneToMany(() => PostReaction, (reaction) => reaction.post, {
    cascade: true,
  })
  reactions: PostReaction[];

  @OneToMany(() => PostComment, (comment: PostComment) => comment.post, {
    cascade: true,
  })
  comments: PostComment[];
}
