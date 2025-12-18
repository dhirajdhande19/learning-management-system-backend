import { pool } from "../../config/db";

export const createCourse = async (
  title: string,
  description: string,
  mentorId: number
) => {
  const result = await pool.query(
    `INSERT INTO courses (title, description, mentor_id)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [title, description, mentorId]
  );

  return result.rows[0];
};
