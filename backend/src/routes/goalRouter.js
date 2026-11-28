import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import { getGoals, setGoal, deleteGoal } from "../controller/goalController.js";
 
const goalRouter = express.Router();
 
goalRouter.use(requireAuth);
goalRouter.get("/", getGoals);
goalRouter.put("/:period", setGoal);
goalRouter.delete("/:period", deleteGoal);
 
export default goalRouter;
 