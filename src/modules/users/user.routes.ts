import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { requireRole } from "../../middlewares/role.middleware";
import { getUsersHandler, approveMentorHandler } from "./user.controller";

const router = Router();

// Admin: get all users
router.get("/", authenticate, requireRole(["ADMIN"]), getUsersHandler);

// Admin: approve mentor
router.put(
  "/:id/approve-mentor",
  authenticate,
  requireRole(["ADMIN"]),
  approveMentorHandler
);

export default router;
