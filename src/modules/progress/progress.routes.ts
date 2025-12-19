import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { requireRole } from "../../middlewares/role.middleware";
import { completeChapterHandler } from "./progress.controller";

const router = Router();

// Student completes a chapter
router.post(
  "/:chapterId/complete",
  authenticate,
  requireRole(["STUDENT"]),
  completeChapterHandler
);

export default router;
