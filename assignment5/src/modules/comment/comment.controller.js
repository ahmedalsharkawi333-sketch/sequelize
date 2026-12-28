import { Router } from "express";
import * as service from "./comment.service.js";

const router = Router();
router.post("/", service.bulkCreate);
router.post("/find-or-create", service.findOrCreate);
router.get("/search", service.search);
router.get("/newest/:postId", service.newest);
router.get("/details/:id", service.details);
router.patch("/:commentId", service.update);
export default router;
