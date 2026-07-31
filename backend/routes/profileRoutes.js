import express from "express";
import { getAccountDetails, updateAccountDetails } from "../controllers/profileControllers/accountProfile.js";

const profileRouter = express.Router();
profileRouter.get("/profile", getAccountDetails);
profileRouter.put("/update-profile", updateAccountDetails);
export default profileRouter;
