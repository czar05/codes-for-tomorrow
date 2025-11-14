import { AuthRequest } from "../middleware/auth";
import { Request,Response } from "express";
import Employee from "../models/employee.model";
import Attendance from "../models/attendance.model";

export const markAttendance = async (req: AuthRequest, res: Response) => {
  try {
    const { hoursWorked } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // 1️⃣ Find the employee record using userId
    const employee = await Employee.findOne({
      where: { userId: req.user.id },
    });

    if (!employee) {
      return res
        .status(404)
        .json({ message: "Employee record not found for this user" });
    }

    const today = new Date().toISOString().slice(0, 10);

    // 2️⃣ Check if attendance already exists for today
    const existing = await Attendance.findOne({
      where: { employeeId: employee.id, date: today },
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: "Attendance already marked today" });
    }

    // 3️⃣ Insert with CORRECT employeeId
    const attendance = await Attendance.create({
      employeeId: employee.id, // << FIXED RIGHT HERE
      date: today,
      hoursWorked,
    });

    return res.json({
      message: "Attendance marked",
      attendance,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

