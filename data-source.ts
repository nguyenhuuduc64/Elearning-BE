import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "root",
  database: "elearning_server",
  synchronize: false,
  logging: true,
  entities: [],
  migrations: [],
  subscribers: [],
});
