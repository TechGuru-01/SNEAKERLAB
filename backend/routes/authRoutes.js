import express from "express";
import { socialLogin } from "../controllers/authControllers/socialAuthController.js";
import { signupCredentials } from "../controllers/authControllers/signupController.js";

const authRouter = express.Router();

// Maps endpoint to explicit social control validation block
authRouter.post("/social-login", socialLogin);
authRouter.post("/signup", signupCredentials);

export default authRouter;
