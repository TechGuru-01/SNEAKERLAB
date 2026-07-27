import pool from "../db.js";
import bcrypt from "bcrypt";

export const signupCredentials = async (req, res) => {
  try {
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
    const cleanPhone = phone ? String(phone).trim() : "";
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
        message: "Please fill in all required Fields",
      });
    }

    if (password !== confirm_password) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // PostgreSQL Query - gamit ang $1-$9 at RETURNING clause
    const insertUser = `
      INSERT INTO users 
        (first_name, last_name, email, phone, address, size, password, auth_provider, role)
      VALUES 
        ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id, first_name, last_name, email, phone, address, size, auth_provider, role;
    `;

    const result = await pool.query(insertUser, [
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

    // Sa pg, nakatabi ang returned rows sa result.rows[0]
    const newUser = result.rows[0];

    return res.status(201).json({
      success: true,
      message: "User registered successfully!",
      user: newUser,
    });
  } catch (error) {
    console.error("Signup error:", error);

    // 23505 ang error code ni Postgres para sa duplicate email/unique key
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
