import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { requireRole } from "../../middlewares/role.middleware";
import {
  createCourseHandler,
  assignCourseHandler,
  getMyCoursesHandler,
} from "./course.controller";
import { validate } from "../../middlewares/validate.middleware";
import { assignCourseSchema, createCourseSchema } from "./course.schema";

const router = Router();

router.get("/my", authenticate, requireRole(["STUDENT"]), getMyCoursesHandler);

router.post(
  "/:courseId/assign",
  authenticate,
  requireRole(["MENTOR"]),
  validate(assignCourseSchema),
  assignCourseHandler
);

router.post(
  "/",
  authenticate,
  requireRole(["MENTOR"]),
  validate(createCourseSchema),
  createCourseHandler
);

export default router;
