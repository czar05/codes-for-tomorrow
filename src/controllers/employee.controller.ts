import { Request, Response } from "express";
import User from "../models/user.model";
import Employee from "../models/employee.model";
import bcrypt from "bcrypt";

export const createEmployee = async (req: Request, res: Response) => {
  try {
    const { name, email, password, basicSalary, hra, allowances, deductions } =
      req.body;

    // 1. Create User (role: employee)
    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: "employee",
    });

    // 2. Create Employee Salary Profile
    const employee = await Employee.create({
      userId: user.id,
      basicSalary,
      hra,
      allowances,
      deductions,
    });

    res.json({
      message: "Employee created successfully",
      user,
      employee,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const getEmployeeById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findOne({
      where: { id },
      include: [User],
    });

    if (!employee)
      return res.status(404).json({ message: "Employee not found" });

    res.json(employee);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "something went wrong" });
  }
};