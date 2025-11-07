import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from './entities/User';
import { Booking } from './entities/Booking';
import { Payment } from './entities/Payment';
import dotenv from 'dotenv';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DATABASE_HOST || 'localhost',
  port: Number(process.env.DATABASE_PORT || 3306),
  username: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || 'rootpw',
  database: process.env.DATABASE_NAME || 'travel',
  synchronize: false,
  logging: false,
  entities: [User, Booking, Payment],
});
