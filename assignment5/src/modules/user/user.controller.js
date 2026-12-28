import { Router } from "express";
import * as service from "./user.service.js";

const router = Router();
router.post("/signup", service.signup);
router.get("/by-email", service.getByEmail); // must be before "/:id"
router.put("/:id", service.createOrUpdate);
router.get("/:id", service.getById);
export default router;
