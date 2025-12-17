import { Router } from "express";
import * as authController from "./auth.controller";
import { validate } from "../../middlewares/validate.middleware";
import { registerSchema } from "./auth.schema";

const router = Router();

router.post("/register", validate(registerSchema), authController.RegisterUser);

export default router;
