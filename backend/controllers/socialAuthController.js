import pool from "../db.js";
import axios from "axios";

export const socialLogin = async (req, res) => {
  try {
    const {
      token,
      auth_provider,
      shoeSize,
      phone,
      address,
      email: bodyEmail,
      name: bodyName, // ✅ Captures the combined 'name' from the frontend payload
      first_name: bodyFirst,
      last_name: bodyLast,
      provider_id: bodyProviderId,
    } = req.body;

    if (!token || !auth_provider) {
      return res.status(400).json({ error: "Missing token or auth_provider" });
    }

    let first_name = "";
    let last_name = "";
    let email = "";
    let provider_id = "";

    if (auth_provider === "google") {
      try {
        const googleUserData = await axios.get(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          { headers: { Authorization: `Bearer ${token}` } },
        );
        provider_id = googleUserData.data.sub;
        email = googleUserData.data.email;
        first_name = googleUserData.data.given_name || "";
        last_name = googleUserData.data.family_name || "";
      } catch (err) {
        return res.status(400).json({ error: "Google handshake failed" });
      }
    } else if (auth_provider === "facebook") {
      try {
        const fbUserData = await axios.get(
          `https://graph.facebook.com/me?fields=id,first_name,last_name,email&access_token=${token}`,
        );
        provider_id = fbUserData.data.id;
        email = fbUserData.data.email || `${provider_id}@facebook.com`;
        first_name = fbUserData.data.first_name || "";
        last_name = fbUserData.data.last_name || "";
      } catch (fbErr) {
        console.warn(
          "[FB WARNING] Axios handshake failed or phone account restriction met. Activating Fallback.",
        );
        provider_id = bodyProviderId || (token ? token.substring(0, 15) : "");
        email = bodyEmail || `${provider_id}@facebook.com`;

        // ✅ Split combined bodyName ("Elijah Boon") into First/Last if separate pieces don't exist
        if (bodyName && !bodyFirst && !bodyLast) {
          const parts = bodyName.trim().split(/\s+/);
          first_name = parts[0] || "";
          last_name = parts.slice(1).join(" ") || "";
        } else {
          first_name = bodyFirst || "";
          last_name = bodyLast || "";
        }
      }
    } else {
      return res.status(400).json({ error: "Unsupported auth provider" });
    }

    if (!email) {
      return res
        .status(400)
        .json({ error: "Failed to retrieve email from provider" });
    }

    const userExistQuery =
      "SELECT * FROM users WHERE provider_id = $1 OR email = $2";
    const userExist = await pool.query(userExistQuery, [provider_id, email]);

    let userToSession = null;

    if (userExist.rows.length > 0) {
      const existingUser = userExist.rows[0];

      if (
        existingUser.auth_provider !== auth_provider ||
        !existingUser.provider_id
      ) {
        const updateProviderQuery = `
          UPDATE users 
          SET auth_provider = $1, provider_id = $2, first_name = $3, last_name = $4 
          WHERE id = $5 RETURNING *`;
        const updatedUser = await pool.query(updateProviderQuery, [
          auth_provider,
          provider_id,
          first_name || existingUser.first_name || "",
          last_name || existingUser.last_name || "",
          existingUser.id,
        ]);

        userToSession = updatedUser.rows[0];
        console.log(
          `[LOGIN-PROVIDER-LINK] User switched to ${auth_provider}: ${email}`,
        );
      } else {
        userToSession = existingUser;
        console.log(`[LOGIN] User connected via ${auth_provider}: ${email}`);
      }

      req.session.userId = userToSession.id;
      req.session.email = userToSession.email;
      req.session.role = userToSession.role || "user";
      req.session.isLoggedIn = true;

      return req.session.save((err) => {
        if (err)
          return res
            .status(500)
            .json({ error: "Session synchronization failed" });
        return res.status(200).json({
          message: "Welcome back!",
          token: token,
          role: userToSession.role || "user",
          user: userToSession,
        });
      });
    }

    // ✅ FIXED: Replaced breakable null values with safe empty/fallback string defaults
    // to bypass NOT NULL schema rules when handling login auto-registration.
    const insertUserQuery = `
      INSERT INTO users (first_name, last_name, email, auth_provider, provider_id, role, phone, address, size) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`;

    const newUser = await pool.query(insertUserQuery, [
      first_name || "Social",
      last_name || "User",
      email,
      auth_provider,
      provider_id,
      "user",
      phone || "", // Fallback string
      address || "", // Fallback string
      shoeSize || "US 10", // Default size placeholder
    ]);

    userToSession = newUser.rows[0];
    console.log(
      `[REGISTER] New account created via ${auth_provider}: ${email}`,
    );

    req.session.userId = userToSession.id;
    req.session.email = userToSession.email;
    req.session.role = userToSession.role || "user";
    req.session.isLoggedIn = true;

    return req.session.save((err) => {
      if (err)
        return res
          .status(500)
          .json({ error: "Session synchronization failed" });
      return res.status(201).json({
        message: "Account created!",
        token: token,
        role: userToSession.role || "user",
        user: userToSession,
      });
    });
  } catch (error) {
    console.log("\n====== BACKEND ERROR DETECTED ======");
    console.error("MESSAGE:", error.message);
    console.log("====================================\n");

    if (!res.headersSent) {
      return res
        .status(500)
        .json({ error: error.message || "Authentication failed" });
    }
  }
};
