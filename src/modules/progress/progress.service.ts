import { pool } from "../../config/db";

export const completeChapter = async (
  studentId: number,
  courseId: number,
  chapterId: number
) => {
  const result = await pool.query(
    `
    INSERT INTO chapter_progress (student_id, course_id, chapter_id)
    VALUES ($1, $2, $3)
    ON CONFLICT DO NOTHING
    `,
    [studentId, courseId, chapterId]
  );
};
