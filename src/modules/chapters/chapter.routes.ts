import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { requireRole } from "../../middlewares/role.middleware";
import { addChapterHandler } from "./chapter.controller";
import { validate } from "../../middlewares/validate.middleware";
import { createChapterSchema } from "./chapter.schema";

const router = Router();

router.post(
  "/:courseId/chapters",
  authenticate,
  requireRole(["MENTOR"]),
  validate(createChapterSchema),
  addChapterHandler
);

export default router;
