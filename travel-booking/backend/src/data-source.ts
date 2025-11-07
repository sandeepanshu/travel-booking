import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entities/User";
import { Booking } from "./entities/Booking";
import { Payment } from "./entities/Payment";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DATABASE_PORT || 3306),
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "rootpw",
  database: process.env.DATABASE_NAME || "travel_booking",
  synchronize: false,
  logging: false,
  entities: [User, Booking, Payment],
});
