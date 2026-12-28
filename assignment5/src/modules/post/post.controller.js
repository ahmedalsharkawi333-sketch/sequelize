import { Router } from "express";
import * as service from "./post.service.js";

const router = Router();
router.post("/", service.createPost);
router.get("/details", service.getDetails);
router.get("/comment-count", service.getCommentCount);
router.delete("/:postId", service.deletePost);
export default router;
