import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, OneToMany } from 'typeorm';
import { User } from './User';
import { Payment } from './Payment';

@Entity({ name: 'bookings' })
export class Booking {
  @PrimaryGeneratedColumn('increment')
  id!: number;

  @ManyToOne(() => User, u => u.bookings, { nullable: true })
  user?: User;

  @Column({ nullable: true })
  booking_reference?: string;

  @Column({ nullable: true })
  provider_booking_ref?: string;

  @Column('decimal', { precision: 12, scale: 2, default: 0 })
  total_amount!: number;

  @Column({ default: 'INR' })
  currency!: string;

  @Column({ default: 'pending' })
  status!: string;

  @Column({ type: 'json', nullable: true })
  booking_payload?: any;

  @CreateDateColumn()
  created_at!: Date;

  @OneToMany(() => Payment, p => p.booking)
  payments!: Payment[];
}
