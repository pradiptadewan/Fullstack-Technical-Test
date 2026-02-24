import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class Todo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ default: 'pending' })
  status: string;

  @Column({ type: 'text', nullable: true })
  problem_desc: string;

  @Column({ type: 'text', nullable: true })
  ai_recommendation: string;

  @CreateDateColumn()
  created_at: Date;
}