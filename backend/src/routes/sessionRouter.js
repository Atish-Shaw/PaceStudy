import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import {startSession, stopSession, getCurrentSession, getTodaySummary, allSession} from "../controller/sessionController.js";
const sessionRouter = express.Router();

sessionRouter.use(requireAuth);
sessionRouter.post("/" ,startSession);
sessionRouter.patch("/stop", stopSession);
sessionRouter.get("/current", getCurrentSession);
sessionRouter.get("/today", getTodaySummary);
sessionRouter.get("/allsession", allSession);

export default sessionRouter;