import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('document_record')
export class DocumentRecord {
  @PrimaryGeneratedColumn()
  document_id: number;

  @Column()
  user_id: number;

  @Column({ type: 'varchar', length: 100 })
  document_type: string;

  @Column({ type: 'varchar', length: 255 })
  file_path: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  uploaded_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
