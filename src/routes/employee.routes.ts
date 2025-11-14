import { Router } from "express";
import { createEmployee, getEmployeeById } from "../controllers/employee.controller";
import { auth } from "../middleware/auth";

const router = Router();

// Only HR/Admin can create employees
router.post("/", auth(["hr", "admin"]), createEmployee);

// HR/Admin can view any employee
// Employee can view only their profile
router.get("/:id", auth(["hr", "admin", "employee"]), getEmployeeById);

export default router;