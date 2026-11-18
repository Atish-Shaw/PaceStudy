import express from "express";
import { register, login, getMe, logOut} from "../controller/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login",  login);
authRouter.get("/me",requireAuth, getMe);
authRouter.post("/logout",logOut);

export default authRouter;
