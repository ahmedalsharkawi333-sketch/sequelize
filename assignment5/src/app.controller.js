import express from "express";
import { ValidationError, UniqueConstraintError, ForeignKeyConstraintError, DatabaseError } from "sequelize";
import { sequelize } from "./DB/connection.js";
import "./DB/models/index.js";
import userController from "./modules/user/user.controller.js";
import postController from "./modules/post/post.controller.js";
import commentController from "./modules/comment/comment.controller.js";

export default async function bootstrap() {
  const app = express();
  app.use(express.json());

  app.use(["/users", "/user"], userController);
  app.use("/posts", postController);
  app.use("/comments", commentController);

  app.use((req, res) => res.status(404).json({ message: "Route not found" }));

  // Global error handler (Express 5 forwards async errors here)
  app.use((err, req, res, next) => {
    if (err instanceof UniqueConstraintError)
      return res.status(409).json({ message: "Email already exists." });
    if (err instanceof ValidationError)
      return res.status(400).json({ message: err.errors[0]?.message || err.message });
    if (err instanceof ForeignKeyConstraintError)
      return res.status(400).json({ message: "Invalid userId or postId." });
    if (err instanceof DatabaseError)
      return res.status(400).json({ message: err.message });
    console.error(err);
    res.status(err.status || 500).json({ message: err.status ? err.message : "Server error" });
  });

  await sequelize.authenticate();
  await sequelize.sync();
  app.listen(3000, () => console.log("Server running on port 3000"));
}
