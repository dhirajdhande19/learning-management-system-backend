import jwt from "jsonwebtoken";
import { pool } from "../../config/db";
import bcrypt from "bcrypt";
import { JWT_SECRET } from "../../config/env";

export const registerStudent = async (
  name: string,
  email: string,
  password: string
) => {
  console.log("JWT_SECRET exists:", !!JWT_SECRET);
  console.log("DB URL exists:", !!process.env.DATABASE_URL);

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = pool.query(
    `INSERT INTO users (name, email, password, role)
    VALUES ($1, $2, $3, 'STUDENT')
    RETURNING id, name, email, role`,
    [name, email, hashedPassword]
  );

  return (await result).rows[0];
};

export const loginUser = async (email: string, password: string) => {
  console.log("JWT_SECRET exists:", !!JWT_SECRET);
  console.log("DB URL exists:", !!process.env.DATABASE_URL);

  const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);

  const user = await result.rows[0];
  if (!user) throw new Error("Invalid Credentials");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid Credentials");

  // is user mentor ?
  if (user.role == "MENTOR" && !user.mentor_approved) {
    throw new Error("Mentor is yet to be approved by Admin.");
  }

  const token = jwt.sign(
    { userId: user.id, role: user.role },
    JWT_SECRET as string,
    { expiresIn: "7d" }
  );

  return { token };
};
