const request = require("supertest");
const app = require("../app");

describe("Protected Route", () => {
  let token;

  const user = {
    email: "test2@test.com",
    password: "123456",
  };

  // create user + login
  beforeAll(async () => {
    await request(app).post("/api/auth/register").send(user);

    const res = await request(app)
      .post("/api/auth/login")
      .send(user);

    token = res.body.token;
  });

  // ❌ NO TOKEN
  it("should fail without token", async () => {
    const res = await request(app).get("/api/protected");

    expect(res.statusCode).toBe(401);
  });

  // ❌ INVALID TOKEN
  it("should fail with invalid token", async () => {
    const res = await request(app)
      .get("/api/protected")
      .set("Authorization", "Bearer invalidtoken");

    expect(res.statusCode).toBe(401);
  });

  // ✅ VALID TOKEN
  it("should allow with valid token", async () => {
    const res = await request(app)
      .get("/api/protected")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Protected data");
  });
});