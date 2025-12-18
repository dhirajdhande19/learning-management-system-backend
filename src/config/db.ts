import { Pool } from "pg";
import { DB_PASSWORD } from "./env";

export const pool = new Pool({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: DB_PASSWORD,
  database: "lms_backend",
});
