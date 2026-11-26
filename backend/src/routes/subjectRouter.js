import express from "express";
import {createSubject,deleteSubject,getSubjects,updateSubject} from "../controller/subjectController.js"
import { requireAuth } from "../middleware/authMiddleware.js";

const subjectRouter = express.Router();

subjectRouter.use(requireAuth);
subjectRouter.post("/",createSubject );

subjectRouter.get('/',getSubjects)

subjectRouter.patch("/:id", updateSubject);

subjectRouter.delete("/:id" , deleteSubject);

export default subjectRouter;