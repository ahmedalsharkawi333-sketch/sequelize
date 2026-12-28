import { Sequelize } from "sequelize";

// Create the database first: CREATE DATABASE assignment5;
export const sequelize = new Sequelize(
  process.env.DB_NAME || "assignment5",
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "",
  { host: process.env.DB_HOST || "localhost", dialect: "mysql", logging: false }
);
