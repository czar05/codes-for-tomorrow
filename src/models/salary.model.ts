import { Model, DataTypes } from "sequelize";
import {sequelize} from "../config/database";

class Salary extends Model {}

Salary.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    month: {
      type: DataTypes.STRING, // "2025-01"
      allowNull: false,
    },
    grossSalary: DataTypes.FLOAT,
    totalSalary: DataTypes.FLOAT,
    tax: DataTypes.FLOAT,
    pf: DataTypes.FLOAT,
    netSalary: DataTypes.FLOAT,
    fullDays: DataTypes.INTEGER,
    halfDays: DataTypes.INTEGER,
  },
  { sequelize, modelName: "salary" }
);

export default Salary;