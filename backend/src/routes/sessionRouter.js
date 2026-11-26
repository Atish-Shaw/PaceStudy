import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import {startSession, stopSession, getCurrentSession} from "../controller/sessionController.js";
const sessionRouter = express.Router();

sessionRouter.use(requireAuth);
sessionRouter.post("/" ,startSession);
sessionRouter.patch("/stop", stopSession);
sessionRouter.get("/current", getCurrentSession);

export default sessionRouter;