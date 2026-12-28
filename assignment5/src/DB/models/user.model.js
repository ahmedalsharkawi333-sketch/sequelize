import { DataTypes, ValidationError } from "sequelize";
import { sequelize } from "../connection.js";

export const User = sequelize.define(
  "User",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: { msg: "Invalid email format." } },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        checkPasswordLength(value) {
          if (String(value).length <= 6)
            throw new Error("Password must be longer than 6 characters.");
        },
      },
    },
    role: { type: DataTypes.ENUM("user", "admin"), defaultValue: "user" },
  },
  {
    hooks: {
      beforeCreate: function checkNameLength(user) {
        if (user.name.length <= 2)
          throw new ValidationError("Name must be longer than 2 characters.");
      },
    },
  }
);
