import pool from "../../db.js";

export const getAccountDetails = async (req, res) => {
  try {
    const customerId = req.session?.user?.customer_id;

    if (!customerId) {
      return res.status(401).json({ message: "Unauthorized. Please log in." });
    }

    const profileQuery = `
      SELECT first_name, last_name, email, phone, address, size, created_at AS "date" 
      FROM users 
      WHERE customer_id = $1
    `;

    const { rows } = await pool.query(profileQuery, [customerId]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Profile not found." });
    }

    return res.status(200).json(rows[0]);
  } catch (error) {
    console.error("Failed to fetch user details:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateAccountDetails = async (req, res) => {
  try {
    const customerId = req.session?.user?.customer_id;

    if (!customerId) {
      return res.status(401).json({ message: "Unauthorized. Please log in." });
    }

    const { first_name, last_name, phone, address, size } = req.body;

    // Gagamit tayo ng query na pinapanatili ang lumang value kapag null/undefined ang pumasok
    const updateProfileQuery = `
      UPDATE users 
      SET 
        first_name = COALESCE($1, first_name),
        last_name  = COALESCE($2, last_name),
        phone      = COALESCE($3, phone),
        address    = COALESCE($4, address),
        size       = COALESCE($5, size)
      WHERE customer_id = $6
      RETURNING first_name, last_name, email, phone, address, size, created_at AS "date";
    `;

    const values = [
      first_name !== undefined && first_name !== "" ? first_name : null,
      last_name !== undefined && last_name !== "" ? last_name : null,
      phone !== undefined && phone !== "" ? phone : null,
      address !== undefined && address !== "" ? address : null,
      size !== undefined && size !== "" ? size : null,
      customerId,
    ];

    const { rows } = await pool.query(updateProfileQuery, values);

    if (rows.length === 0) {
      return res.status(404).json({ message: "User profile not found." });
    }

    const updatedUser = rows[0];

    // Synchronize Express Session user data
    if (req.session.user) {
      req.session.user = {
        ...req.session.user,
        ...updatedUser,
      };
    }

    return res.status(200).json({
      message: "Account details updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Failed to update user details:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};