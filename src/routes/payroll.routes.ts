import { Router } from "express";
import { auth } from "../middleware/auth";
import { distributePayrollController, getPayrollHistory } from "../controllers/payroll.controller";

const router = Router();

router.post("/distribute", auth(["admin", "hr"]), distributePayrollController);

router.get("/history", auth(["admin", "hr"]), getPayrollHistory);

export default router;
