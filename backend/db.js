// DATABASE CONFIG FILE
import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Kukunin ang .env sa ROOT folder (katabi ng root package.json)
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  password: String(process.env.DB_PASSWORD || "Elijahboon21"),
  database: process.env.DB_DATABASE || "sneakerLab",
  port: Number(process.env.DB_PORT) || 5432,
});

pool.connect((err, client, release) => {
  if (err) {
    return console.error("failed to connect to database:", err.message);
  }
  console.log("Database connected successfully.");
  if (release) release();
});

export default pool;
