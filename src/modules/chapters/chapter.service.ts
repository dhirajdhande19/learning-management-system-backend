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
