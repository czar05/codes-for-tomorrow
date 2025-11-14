import { Router } from "express";
import { calculateEmployeeSalary, getEmployeeSalary } from "../controllers/salary.controller";
import { auth } from "../middleware/auth";

const router = Router();

// HR/Admin calculates salary
router.post("/calculate", auth(["hr", "admin"]), calculateEmployeeSalary);

// HR/Admin can check any salary, employees can check their own
router.get("/:employeeId", auth(["hr", "admin", "employee"]), getEmployeeSalary);

export default router;