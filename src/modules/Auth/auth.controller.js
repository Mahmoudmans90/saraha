import Router from "express";
import successResponse from "../../utils/response/success.resonse.js";
import * as authService from "./auth.service.js";
import { validation } from "../../midlleware/Validation.midlleware.js";
import { loginSchema, SignUpSchema } from "./auth.validation.js";

const router = Router();

router.post("/signup", validation(SignUpSchema), authService.signup);
router.post("/login", validation(loginSchema), authService.login);
router.post("/refresh", authService.refreshToken);
export default router;
