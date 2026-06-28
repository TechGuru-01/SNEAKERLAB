import express from "express";
import { socialLogin } from "../controllers/socialAuthController.js";

const authRouter = express.Router();

// Maps endpoint to explicit social control validation block
authRouter.post("/social-login", socialLogin);

export default authRouter;
