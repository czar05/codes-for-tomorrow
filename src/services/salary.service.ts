import Attendance from "../models/attendance.model";
import Employee from "../models/employee.model";

export const calculateSalary = async (employeeId: number, month: string) => {
  const employee = await Employee.findByPk(employeeId);

  if (!employee) throw new Error("Employee not found");

  const { basicSalary, hra, allowances, deductions } = employee;

  // 1: Gross salary
  const grossSalary = basicSalary + hra + allowances;

  // 2: PF = 12% of basic salary
  const pf = basicSalary * 0.12;

  // 3: Tax (simple slab)
  const tax = grossSalary > 50000 ? grossSalary * 0.1 : grossSalary * 0.05;

  // 4: Attendance
  const attendance = await Attendance.findAll({
    where: { employeeId, date:month },
  });

  let fullDays = 0;
  let halfDays = 0;

  attendance.forEach((a) => {
    if (a.hoursWorked >= 8) fullDays++;
    else halfDays++;
  });

  const workingDays = fullDays + halfDays;

  // 5: Daily wage
  const dailyWage = grossSalary / 26;

  // 6: Salary calculation
  const totalSalary =
    fullDays * dailyWage + halfDays * (dailyWage / 2);

  const netSalary = totalSalary - tax - pf - deductions;

  return {
    employeeId,
    month,
    grossSalary,
    pf,
    tax,
    fullDays,
    halfDays,
    totalSalary,
    netSalary,
  };
};