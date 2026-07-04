import { Router } from "express";
import * as postService from "./post.service.js";

const router = Router();

router.post("/posts", postService.createPost);
router.delete("/posts/:id", postService.deletePost);
router.get("/details", postService.getAllPosts);
router.get("/comments-count", postService.getPostComments);

export default router;
