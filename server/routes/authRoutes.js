
import { Router } from "express";
import { logout, me, signup } from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";

const authRouter = Router();

authRouter.post("/signup",signup)
authRouter.post("/login",signup)
authRouter.post("/logout",requireAuth,logout)

authRouter.get("/me",requireAuth,me)

export default authRouter