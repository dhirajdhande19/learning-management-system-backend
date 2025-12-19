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

export const assignCourseToStudent = async (
  courseId: number,
  studentId: number
) => {
  await pool.query(
    `INSERT INTO course_assignments (course_id, student_id)
     VALUES ($1, $2)`,
    [courseId, studentId]
  );
};

export const getAssignedCourses = async (studentId: number) => {
  const result = await pool.query(
    `
    SELECT c.*
    FROM courses c
    JOIN course_assignments ca ON ca.course_id = c.id
    WHERE ca.student_id = $1
    `,
    [studentId]
  );

  return result.rows;
};
