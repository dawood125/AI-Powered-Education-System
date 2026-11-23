import { Router } from "express";
import mongoose from "mongoose";
import { getCurrentUser, loginUser, registerUser } from "./auth.controller";
import { authenticateUser } from "../../middleware/authMiddleware";
const authRouter = Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);
authRouter.get("/me", authenticateUser, getCurrentUser);
export default authRouter;