import express from "express";
import { socialLogin } from "../controllers/authControllers/socialAuthController.js";
import { signupCredentials } from "../controllers/authControllers/signupController.js";
import { loginCredentials } from "../controllers/authControllers/loginController.js";

const authRouter = express.Router();

authRouter.post("/social-login", socialLogin);
authRouter.post("/signup", signupCredentials);
authRouter.post("/login", loginCredentials);
authRouter.get("/me", (req, res) => {
  if (req.session && req.session.user) {
    return res.json({
      success: true,
      user: req.session.user,
    });
  }

  return res.status(401).json({
    success: false,
    message: "Unauthorized: No active session",
  });
});

export default authRouter;
