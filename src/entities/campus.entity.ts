import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('campus')
export class Campus {
  @PrimaryGeneratedColumn()
  campus_id: number;

  @Column({ type: 'varchar', length: 100 })
  campus_name: string;

  @Column({ type: 'varchar', length: 255 })
  location: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => User, (user) => user.campus)
  users: User[];
}
