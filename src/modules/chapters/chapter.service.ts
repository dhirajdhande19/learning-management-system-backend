import { pool } from "../../config/db";

export const addChapter = async (
  courseId: number,
  title: string,
  description: string,
  image_url: string,
  video_url: string,
  sequence_order: number
) => {
  const result = await pool.query(
    `INSERT INTO chapters 
     (course_id, title, description, image_url, video_url, sequence_order)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [courseId, title, description, image_url, video_url, sequence_order]
  );

  return await result.rows[0];
};

export const getChaptersWithProgress = async (
  courseId: number,
  studentId: number
) => {
  const result = await pool.query(
    `
    SELECT ch.*,
    EXISTS (
      SELECT 1 FROM chapter_progress cp
      WHERE cp.chapter_id = ch.id
      AND cp.student_id = $2
    ) AS completed
    FROM chapters ch
    WHERE ch.course_id = $1
    ORDER BY ch.sequence_order
    `,
    [courseId, studentId]
  );

  return result.rows;
};
