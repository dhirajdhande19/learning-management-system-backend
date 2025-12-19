import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware";
import { requireRole } from "../../middlewares/role.middleware";
import { getCertificateHandler } from "./certificate.controller";

const router = Router();

router.get(
  "/:courseId",
  authenticate,
  requireRole(["STUDENT"]),
  getCertificateHandler
);

export default router;
