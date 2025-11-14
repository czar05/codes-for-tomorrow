import { DataTypes, Model } from "sequelize";
import {sequelize} from "../config/database";
import User from "./user.model";
import Salary from "./salary.model";

class Employee extends Model {
  public id!: number;
  public userId!: number;
  public basicSalary!: number;
  public hra!: number;
  public allowances!: number;
  public deductions!: number;
}

Employee.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    basicSalary: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    hra: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    allowances: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    deductions: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    tableName: "employees",
  }
);

Employee.belongsTo(User, { foreignKey: "userId" });
User.hasOne(Employee, { foreignKey: "userId" });
Employee.hasMany(Salary, { foreignKey: "employeeId" });
Salary.belongsTo(Employee, { foreignKey: "employeeId" });
export default Employee;