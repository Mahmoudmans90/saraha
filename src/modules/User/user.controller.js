import Router from "express";

const router = Router();
import * as userService from "./user.service.js";
import { authMiddleware } from "../../midlleware/Auth.midlleware.js";

router.get("/profile", authMiddleware, userService.getProfile);

export default router;
