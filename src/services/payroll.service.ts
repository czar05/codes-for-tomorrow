import Employee from "../models/employee.model";
import Salary from "../models/salary.model";
import { calculateSalary } from "./salary.service";

export const distributePayroll = async (month: string) => {
  const employees = await Employee.findAll();

  if (!employees.length) {
    throw new Error("No employees found");
  }

  const results = [];

  for (const emp of employees) {
    const salaryData = await calculateSalary(emp.id, month);

    // Save salary to DB
    const saved = await Salary.create({
      employeeId: emp.id,
      month,
      grossSalary: salaryData.grossSalary,
      pf: salaryData.pf,
      tax: salaryData.tax,
      fullDays: salaryData.fullDays,
      halfDays: salaryData.halfDays,
      totalSalary: salaryData.totalSalary,
      netSalary: salaryData.netSalary,
    });

    results.push(saved);
  }

  return results;
};
