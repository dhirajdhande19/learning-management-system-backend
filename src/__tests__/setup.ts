import request from "supertest";
import app from "../app";

export const api = request(app);

export let studentToken = "";
export let mentorToken = "";

beforeAll(async () => {
  // student login
  const studentRes = await api.post("/api/auth/login").send({
    email: "student@test.com",
    password: "password123",
  });

  studentToken = studentRes.body.token;

  // approved mentor login
  const mentorRes = await api.post("/api/auth/login").send({
    email: "mentor1@lms.com",
    password: "mentor123",
  });

  mentorToken = mentorRes.body.token;
});

afterAll(async () => {
  const { pool } = await import("../config/db");
  await pool.end();
});
