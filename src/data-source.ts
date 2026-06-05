import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entity/User.js";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "mongodb",
  url: process.env.MONGODB_URI,
  synchronize: true,
  logging: false,
  entities: [User],
});
