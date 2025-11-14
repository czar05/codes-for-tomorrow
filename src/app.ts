import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes";
import employeeRoutes from "./routes/employee.routes";
import salaryRoutes from "./routes/salary.routes";
import attendanceRoutes from "./routes/attendance.routes";
import payrollRoutes from "./routes/payroll.routes"


const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRoutes);
app.use("/employees", employeeRoutes);
app.use("/salary", salaryRoutes);
app.use("/attendance", attendanceRoutes);
app.use("/payroll",payrollRoutes)
export default app;