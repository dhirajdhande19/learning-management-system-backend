import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import { pool } from "../../config/db";

export const getCertificateHandler = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const courseId = Number(req.params.courseId);
    const studentId = req.user!.userId;

    const result = await pool.query(
      `
    SELECT * FROM certificates
    WHERE student_id = $1 AND course_id = $2
    `,
      [studentId, courseId]
    );

    if (result.rows.length === 0) {
      return res.status(403).json({ message: "Course not fully completed" });
    }

    res.json(result.rows[0]);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
