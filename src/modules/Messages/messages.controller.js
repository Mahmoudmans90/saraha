import Router from "express";
import * as MessagesService from "./messages.service.js";
import { authMiddleware } from "../../midlleware/Auth.midlleware.js";
import { SendMessageValidation } from "./messages.validation.js";
import { validation } from "../../midlleware/Validation.midlleware.js";
const router = Router();
router.post(
  "/send/:id",
  validation(SendMessageValidation),
  authMiddleware,
  MessagesService.SendMessage,
);
export default router;
