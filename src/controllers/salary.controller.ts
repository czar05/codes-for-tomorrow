import { Request, Response } from "express";
import Attendance from "../models/attendance.model";
import Employee from "../models/employee.model";
import Salary from "../models/salary.model";

import { calculateSalary } from "../services/salary.service";

export const calculateEmployeeSalary = async (req: Request, res: Response) => {
  try {
    const { employeeId, month } = req.body;

    const salary = await calculateSalary(employeeId, month);

    return res.status(200).json({
      message: "Salary calculated successfully",
      data: salary,
    });
  } catch (err: any) {
    return res.status(500).json({ message: err });
  }
};

export const getEmployeeSalary = async (req: Request, res: Response) => {
  try {
    
    const { employeeId } = req.params;
    const { month } = req.query;
    
    const salary = await Salary.findOne({
      where: { employeeId, month },
    });

    if (!salary) return res.status(404).json({ message: "Not found" });

    res.json(salary);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
};