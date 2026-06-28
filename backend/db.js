// DATABASE CONFIG FILE
import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config({ path: "../config.env" });

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT,
});

pool.connect((err, client, release) => {
  if (err) {
    return console.error("failed to connect to datbase");
  }
  console.log("Database connected successfully.");
  if (release) release();
});

export default pool;
