import express from "express";
import { socialLogin } from "../controllers/authController.js";

const router = express.Router();

// Maps endpoint to explicit social control validation block
router.post("/social-login", socialLogin);

export default router;
