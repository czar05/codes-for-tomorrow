import { Request, Response } from "express";
import { distributePayroll } from "../services/payroll.service";
import Salary from "../models/salary.model";

export const distributePayrollController = async (req: Request, res: Response) => {
  try {
    const { month } = req.body;

    if (!month) {
      return res.status(400).json({ message: "Month is required (YYYY-MM)" });
    }

    const result = await distributePayroll(month);

    return res.status(200).json({
      message: "Payroll distributed successfully",
      count: result.length,
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

// GET PAYROLL HISTORY
export const getPayrollHistory = async (req: Request, res: Response) => {
  try {
    const { month } = req.query;

    if (!month) {
      return res.status(400).json({ message: "Month is required" });
    }

    const history = await Salary.findAll({
      where: { month },
      include: ["Employee"], // because Salary.belongsTo(Employee)
    });

    return res.status(200).json({
      message: "Payroll history fetched successfully",
      data: history,
    });

  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
