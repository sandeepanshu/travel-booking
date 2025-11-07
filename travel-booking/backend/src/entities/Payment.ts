import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Booking } from './Booking';

@Entity({ name: 'payments' })
export class Payment {
  @PrimaryGeneratedColumn('increment')
  id!: number;

  @ManyToOne(() => Booking, b => b.payments, { nullable: true })
  booking?: Booking;

  @Column({ nullable: true })
  provider!: string;

  @Column({ nullable: true })
  provider_payment_id?: string;

  @Column('decimal', { precision: 12, scale: 2, default: 0 })
  amount!: number;

  @Column({ default: 'initiated' })
  status!: string;

  @CreateDateColumn()
  created_at!: Date;
}
