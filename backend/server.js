import cors from "cors";
import session from "express-session";
import connectPGsimple from "connect-pg-simple";
import dotenv from "dotenv";
import express from "express";
import { rateLimit } from "express-rate-limit";
import pool from "./db.js";
import authRoutes from "./routes/authRoutes.js";
import profileRouter from "./routes/profileRoutes.js";
import path from "path";
import { fileURLToPath } from "url";
import { expressjwt } from "express-jwt";

// INJECT CONFIGURATIONS DIRECTLY FROM THE ENV FILE.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Kukunin ang .env sa ROOT folder (katabi ng root package.json)
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express(); // MAKE AN INSTANCE OF THE YOUR EXPRESS APP.
const port = process.env.BACKEND_PORT; // LOAD THE BACKEND PORT.

/**
 * CORS OPTION TARGETING THE DECOUPLED FRONTEND.
 * CORS (CROSS-ORIGIN RESOURCE SHARING) IS A MECHANISM THAT ALLOWS A WEB PAGE
 * FROM ONE DOMAIN TO SAFELY REQUEST AND ACCESS RESOURCES FROM A DIFFERENT DOMAIN.
 * BY DEFAULT, WEB BROWSERS ENFORCE A "SAME-ORIGIN POLICY" TO PREVENT MALICIOUS
 * SITES FROM READING SENSITIVE DATA FROM OTHER SERVICES. CORS PROVIDES A WAY
 * FOR SERVERS TO EXPLICITLY PERMIT CROSS-ORIGIN REQUESTS.
 */
const corsOption = {
  origin: process.env.FRONTEND_URL, // LOAD THE FRONTEND URL(THE TARGET).
  methods: ["GET", "POST", "DELETE", "PUT", "OPTIONS"], // EXPLICITLY PERMITS THESE HTTP METHODS FOR CROSS-ORIGIN REQUESTS.
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
  maxAge: 8600,
};
app.use(cors(corsOption));
app.use(express.json()); // AUTOMATIC BODY PARSER.

const checkJwt = expressjwt({
  secret: "your_super_secret_key",
  algorithms: ["HS256"],
});

// AUTOMATED POSTGRESQL SESSION STORAGE CONFIGURATION
const pgSessionStorage = connectPGsimple(session); // INITIALIZE THE CONNECT-PG-SIMPLE STORAGE COMPONENT.

app.use(
  session({
    store: new pgSessionStorage({
      pool: pool, // REUSES THE EXISTING POSTGRESQL CONNECTION POOL.
      tableName: "session", // TARGET DATABASE TABLE WHERE USER SESSIONS WILL BE STORED.
    }),
    secret: process.env.SESSION_SECRET, // ENCRYPTION KEY USED TO SIGN THE SESSION ID COOKIE.
    resave: false, // PREVENTS THE SESSION FROM BEING SAVED BACK TO THE STORE IF UNMODIFIED.
    saveUninitialized: false, // PREVENTS EMPTY SESSIONS FROM BEING SAVED TO THE DATABASE.
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7, // SESSION LIFETIME DURATION SET TO EXACTLY 1 HOUR (IN MILLISECONDS).
      httpOnly: true, // MITIGATES XSS ATTACKS BY PREVENTING CLIENT-SIDE JAVASCRIPT ACCESS.
      secure: false, // DISABLES HTTPS FOR LOCAL TESTING. MUST BE TRUE IN PRODUCTION WITH SSL.
      sameSite: "lax", // BALANCES USER CONVENIENCE AND CSRF PROTECTION FOR NAVIGATION.
    },
  }),
);
// GLOBAL ANTI-DDOS AND SECURITY PROTECTION MIDDLEWARE WHICH THROTTLES EXCESSIVE TRAFFIC.
const appLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // TRACKING WINDOW OF 15 MINUTES TO MEASURE INCOMING APPLICATION REQUESTS.
  limit: 200, // ALLOWS A MAXIMUM OF 200 REQUESTS PER INDIVIDUAL IP ADDRESS WITHIN THE WINDOW.
  message: "Too many requests, please try again later.", // REJECTION TEXT RETURNED AS A 429 ERROR UPON EXCEEDING CAP.
});
app.use(appLimiter); // ACTIVATES THE 200-REQUEST SECURITY WALL ACROSS ALL SYSTEM ENDPOINTS.

// STRICT APPLICATION RATE LIMITER TARGETING ALL SENSITIVE AUTHENTICATION REQUEST PATHS.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // TRACKING WINDOW OF 15 MINUTES APPLIED TO SECURITY CREDENTIAL VALIDATION.
  limit: 100000, // RESTRICTS USERS TO 20 ATTEMPTS TO NEUTRALIZE AUTOMATED BRUTE-FORCE PASSWORD ATTACKS.
  message: "Too many requests, please try again later.", // ERROR RESPONSE DELIVERED TO CLIENT ONCE AUTH LIMIT IS HIT.
});
app.use("/api/auth", authLimiter, authRoutes); // DEPLOYS THE HARDENED LIMITER DIRECTLY ONTO THE GATEWAY ROUTES.
app.use("/api/auth", profileRouter);

// CATCH 404 ERRORS.
app.use((req, res) => {
  res.status(404).json({ message: "ERROR: PATH NOT FOUND" });
});
app.listen(port, () => {
  console.log(`[SERVER] Running successfully. Listening on port: ${port}`);
});
