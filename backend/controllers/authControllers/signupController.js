import pool from "../../db.js";
import bcrypt from "bcrypt";
import { createRequire } from "module";

// Safe JSON loading for ESM in Node.js v24+
const require = createRequire(import.meta.url);
const disposableDomains = require("disposable-email-domains");

export const signupCredentials = async (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({
      success: false,
      message: "No request data received.",
    });
  }

  const {
    provider,
    role,
    first_name,
    last_name,
    email,
    phone,
    shoeSize,
    address,
    password,
    confirm_password,
  } = req.body;

  const cleanProvider = provider ? String(provider).trim() : "credentials";
  const cleanRole = role ? String(role).trim() : "user";
  const cleanFirstName = first_name ? String(first_name).trim() : "";
  const cleanLastName = last_name ? String(last_name).trim() : "";
  const cleanEmail = email ? String(email).trim().toLowerCase() : "";
  const cleanPhone = phone ? phone.trim() : "";
  const cleanAddress = address ? String(address).trim() : "";
  const cleanShoeSize = shoeSize ? String(shoeSize).trim() : "10.5";

  if (
    !cleanFirstName ||
    !cleanLastName ||
    !cleanEmail ||
    !cleanPhone ||
    !cleanAddress ||
    !password
  ) {
    return res.status(400).json({
      success: false,
      message: "Please fill in all required fields.",
    });
  }

  if (password !== confirm_password) {
    return res.status(400).json({
      success: false,
      message: "Passwords do not match.",
    });
  }

  const domain = cleanEmail.split("@")[1];

  const myCustomBlacklist = [
    "candaba.com",
    "guerrillamail.biz",
    "tempmail.net",
  ];

  if (
    domain &&
    (disposableDomains.includes(domain) || myCustomBlacklist.includes(domain))
  ) {
    return res.status(400).json({
      success: false,
      message: "Temporary/disposable email addresses are not allowed.",
    });
  }

  try {
    const checkUserPhoneQuery = `
      SELECT * FROM users 
      WHERE phone = $1
      LIMIT 1;
    `;
    const phoneCheck = await pool.query(checkUserPhoneQuery, [cleanPhone]);
    if (phoneCheck.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Phone number is already in use.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const insertUserQuery = `
      INSERT INTO users 
        (first_name, last_name, email, phone, address, size, password, auth_provider, role)
      VALUES 
        ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING customer_id, first_name, last_name, email, phone, address, size, auth_provider, role;
    `;

    const result = await pool.query(insertUserQuery, [
      cleanFirstName,
      cleanLastName,
      cleanEmail,
      cleanPhone,
      cleanAddress,
      cleanShoeSize,
      hashedPassword,
      cleanProvider,
      cleanRole,
    ]);

    const newUser = result.rows[0];

    return res.status(201).json({
      success: true,
      message: "User registered successfully!",
      user: newUser,
    });
  } catch (error) {
    console.error("Signup error:", error);

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "Email already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error.",
    });
  }
};
