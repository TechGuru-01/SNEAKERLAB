import cors from "cors";
import session from "express-session";
import connectPGsimple from "connect-pg-simple";
import dotenv from "dotenv";
import express from "express";
import { rateLimit } from "express-rate-limit";
import pool from "./db.js";
import authRoutes from "./routes/authRoutes.js";

// Inject configurations directly from your config.env file
dotenv.config({ path: "./config.env" });

const app = express();
const port = process.env.BACKEND_PORT || 5000;

// CORS Options targeting your decoupled frontend
const corsOption = {
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "DELETE", "PUT", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
  maxAge: 8600,
};
app.use(cors(corsOption));
app.use(express.json());

// Postgres-backed session persistence engine
const pgSessionStorage = connectPGsimple(session);
app.use(
  session({
    store: new pgSessionStorage({
      pool: pool,
      tableName: "session",
    }),
    secret: process.env.SESSION_SECRET || "fallback_sneaker_lab_secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60, // 1 hour session duration
      httpOnly: true,
      secure: false, // Set to true if running behind production HTTPS/SSL
      sameSite: "lax",
    },
  }),
);

// Global anti-DDOS / security protection middleware
const appLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  message: "Too many requests, please try again later.",
});
app.use(appLimiter);

// Mounting the explicit Authentication Router path
app.use("/api/auth", authRoutes);

// Catch-all structural 404 handler
// 🟢 OR EVEN CLEANER: No string parameter needed for a global fallback
app.use((req, res) => {
  res.status(404).json({ message: "ERROR: PATH NOT FOUND" });
});
app.listen(port, () => {
  console.log(`[SERVER] Running successfully. Listening on port: ${port}`);
});
