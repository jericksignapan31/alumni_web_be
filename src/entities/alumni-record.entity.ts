import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('alumni_records')
export class AlumniRecord {
  @PrimaryGeneratedColumn()
  record_id: number;

  @Column()
  user_id: number;

  @Column({ type: 'varchar', length: 100 })
  student_id_number: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  course: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  major: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  department: string;

  @Column({ type: 'smallint', nullable: true })
  year_started: number;

  @Column({ type: 'smallint', nullable: true })
  year_graduated: number;

  @Column({ type: 'numeric', precision: 4, scale: 2, nullable: true })
  gwa: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  academic_status: string;

  @Column({ type: 'text', nullable: true })
  awards: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
