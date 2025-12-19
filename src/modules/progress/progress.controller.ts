import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";
import { pool } from "../../config/db";
import { completeChapter } from "./progress.service";
import { issueCertificateIfEligible } from "../certificates/certificate.service";

export const completeChapterHandler = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const chapterId = Number(req.params.chapterId);
    const studentId = req.user!.userId;

    // get chapter
    const chapterRes = await pool.query(
      `SELECT * FROM chapters WHERE id = $1`,
      [chapterId]
    );
    const chapter = chapterRes.rows[0];

    // check previous chapter
    if (chapter.sequence_order > 1) {
      const prev = await pool.query(
        `
      SELECT cp.id FROM chapter_progress cp
      JOIN chapters ch ON ch.id = cp.chapter_id
      WHERE cp.student_id = $1
      AND ch.course_id = $2
      AND ch.sequence_order = $3
      `,
        [studentId, chapter.course_id, chapter.sequence_order - 1]
      );

      if (prev.rows.length === 0) {
        return res
          .status(403)
          .json({ message: "Complete previous chapter first" });
      }
    }

    await completeChapter(studentId, chapter.course_id, chapterId);
    await issueCertificateIfEligible(studentId, chapter.course_id);
    res.json({ message: "Chapter completed" });
  } catch (err: any) {
    res.status(400).json({ message: "Invalid chapter completion request" });
  }
};
