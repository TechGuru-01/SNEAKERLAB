import pool from "../../db.js";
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
      name: bodyName,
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
    let userPhone = phone || "";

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
        first_name = fbUserData.data.first_name || "";
        last_name = fbUserData.data.last_name || "";

        if (fbUserData.data.email) {
          email = fbUserData.data.email;
        } else if (userPhone) {
          email = `${userPhone.replace(/[^0-9]/g, "")}@mobile.facebook.com`;
        } else {
          email = `${provider_id}@facebook.com`;
        }
      } catch (fbErr) {
        provider_id =
          bodyProviderId ||
          (token ? token.substring(0, 15) : `fb_${Date.now()}`);

        if (bodyEmail) {
          email = bodyEmail;
        } else if (userPhone) {
          email = `${userPhone.replace(/[^0-9]/g, "")}@mobile.facebook.com`;
        } else {
          email = `${provider_id}@facebook.com`;
        }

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
      email = `user_${Date.now()}_${Math.floor(Math.random() * 1000)}@social.com`;
    }

    const userExistQuery =
      "SELECT * FROM users WHERE auth_provider = $1 AND (provider_id = $2 OR email = $3)";
    const userExist = await pool.query(userExistQuery, [
      auth_provider,
      provider_id,
      email,
    ]);

    let userToSession = null;

    if (userExist.rows.length > 0) {
      userToSession = userExist.rows[0];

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

    const insertUserQuery = `
      INSERT INTO users (first_name, last_name, email, auth_provider, provider_id, role, phone, address, size) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`;

    let newUser;
    try {
      newUser = await pool.query(insertUserQuery, [
        first_name || "Social",
        last_name || "User",
        email,
        auth_provider,
        provider_id,
        "user",
        userPhone,
        address || "",
        shoeSize || "US 10",
      ]);
    } catch (insertErr) {
      if (insertErr.code === "23505") {
        const uniqueEmail = `${email.split("@")[0]}_${auth_provider}_${Date.now()}@${email.split("@")[1] || "social.com"}`;
        newUser = await pool.query(insertUserQuery, [
          first_name || "Social",
          last_name || "User",
          uniqueEmail,
          auth_provider,
          provider_id,
          "user",
          userPhone,
          address || "",
          shoeSize || "US 10",
        ]);
      } else {
        throw insertErr;
      }
    }

    userToSession = newUser.rows[0];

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
    if (!res.headersSent) {
      return res
        .status(500)
        .json({ error: error.message || "Authentication failed" });
    }
  }
};
  