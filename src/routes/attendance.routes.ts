import { Router } from "express";
import { markAttendance } from "../controllers/attendance.controller";
import { auth } from "../middleware/auth";

const router = Router();

// Employee marks attendance
router.post("/mark", auth(["employee"]), markAttendance);

export default router;