import { Router } from "express";
import { createAssignment } from "../controllers/assignment.controller";

const router = Router();

router.post("/create", createAssignment);

export default router;