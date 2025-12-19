import { pool } from "../../config/db";

export const issueCertificateIfEligible = async (
  studentId: number,
  courseId: number
) => {
  const total = await pool.query(
    `SELECT COUNT(*) FROM chapters WHERE course_id = $1`,
    [courseId]
  );

  const completed = await pool.query(
    `
    SELECT COUNT(*) FROM chapter_progress
    WHERE student_id = $1 AND course_id = $2
    `,
    [studentId, courseId]
  );

  if (Number(total.rows[0].count) === Number(completed.rows[0].count)) {
    await pool.query(
      `
      INSERT INTO certificates (student_id, course_id, pdf_url)
      VALUES ($1, $2, 'generated-later.pdf')
      ON CONFLICT DO NOTHING
      `,
      [studentId, courseId]
    );
  }
};
