import { api } from "./setup";

describe("Auth & RBAC", () => {
  it("should block unapproved mentor login", async () => {
    const res = await api.post("/api/auth/login").send({
      email: "mentor2@lms.com", // unapproved mentor
      password: "mentor123",
    });

    expect(res.status).toBe(401);
  });

  it("should block student from mentor-only route", async () => {
    const loginRes = await api.post("/api/auth/login").send({
      email: "dhiraj@gmail.com",
      password: "dhiraj",
    });

    const token = loginRes.body.token;

    const res = await api
      .post("/api/courses")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Illegal Course",
        description: "Should fail",
      });

    expect(res.status).toBe(403);
  });
});
