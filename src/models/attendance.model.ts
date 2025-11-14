import { DataTypes, Model } from "sequelize";
import {sequelize} from "../config/database";
import Employee from "./employee.model";

class Attendance extends Model {
  public id!: number;
  public employeeId!: number;
  public date!: Date;
  public hoursWorked!: number;
}

Attendance.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    hoursWorked: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "attendance",
  }
);

Attendance.belongsTo(Employee, { foreignKey: "employeeId" });
Employee.hasMany(Attendance, { foreignKey: "employeeId" });

export default Attendance;