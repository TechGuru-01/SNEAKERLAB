import bcrypt from "bcryptjs";
import pool from "../../db.js";

export const loginCredentials = async (req, res) => {
  const { username, password } = req.body || {};

  const cleanUsername = username ? String(username).trim() : "";
  const cleanPassword = password ? String(password).trim() : "";

  if (!cleanUsername || !cleanPassword) {
    return res
      .status(400)
      .json({ success: false, message: "Username and password are required." });
  }

  try {
    const getUserQuery = `
      SELECT * FROM users 
      WHERE LOWER(CONCAT(first_name, ' ', last_name)) = LOWER($1)
         OR LOWER(first_name) = LOWER($1)
         OR LOWER(email) = LOWER($1)
    `;

    const result = await pool.query(getUserQuery, [cleanUsername]);

    if (!result.rows || result.rows.length === 0) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials." });
    }

    const user = result.rows[0];

    const userPasswordHash = user.password || user.password_hash;

    if (!userPasswordHash) {
      return res.status(500).json({
        success: false,
        message: "Database error: Password hash missing in record.",
      });
    }

    const isMatch = await bcrypt.compare(cleanPassword, userPasswordHash);

    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials." });
    }

    const { password: _, password_hash: __, ...userData } = user;

    req.session.user = userData;

    req.session.save((err) => {
      if (err) {
        console.error("Session save error:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to initialize session.",
        });
      }

      return res.json({
        success: true,
        message: "Login successful",
        user: userData,
      });
    });
  } catch (error) {
    console.error("Login controller error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Server error. Please try again later.",
    });
  }
};
