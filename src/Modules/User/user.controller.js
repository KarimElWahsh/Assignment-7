import { Router } from "express";
import * as userService from "./user.service.js";
const router = Router();

router.post("/signup", userService.signup);
router.post("/login", userService.login);
router.put("/update/:id", userService.updateUser);
router.get("/by-email", userService.findByEmail);
router.get("/:id", userService.getUser);

export default router;
