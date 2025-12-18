import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { requireRole } from "../../middlewares/role.middleware";
import { createCourseHandler } from "./course.controller";
import { validate } from "../../middlewares/validate.middleware";
import { createCourseSchema } from "./course.schema";

const router = Router();

router.post(
  "/",
  authenticate,
  requireRole(["MENTOR"]),
  validate(createCourseSchema),
  createCourseHandler
);

export default router;
