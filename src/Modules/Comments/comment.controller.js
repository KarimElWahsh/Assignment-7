import { Router } from "express";
import * as commentService from "./comment.service.js";
const router = Router();

router.post("/comments", commentService.createComments);
router.patch("/comments/:id", commentService.updateComment);
router.post("/find-or-create", commentService.findOrCreateComment);
router.get("/search", commentService.searchComments);
router.get("/newest/:PostId", commentService.getNewestComments);
router.get("/details/:id", commentService.getComment);

export default router;
