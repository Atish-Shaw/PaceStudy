import express from "express";
import { register, login, getMe, logOut} from "../controller/authController.js";
const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login",  login);
authRouter.get("/me", getMe);
authRouter.post("/logout",logOut);

export default authRouter;
