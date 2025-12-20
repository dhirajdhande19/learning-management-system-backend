import { pool } from "../../config/db";

export const getAllUsers = async () => {
  const result = await pool.query(
    `SELECT id, name, email, role, mentor_approved FROM users`
  );
  return result.rows;
};

export const approveMentorById = async (userId: number) => {
  const result = await pool.query(
    `
    UPDATE users
    SET mentor_approved = true
    WHERE id = $1 AND role = 'MENTOR'
    RETURNING id, name, email, role, mentor_approved
    `,
    [userId]
  );

  return result.rows[0];
};
