const request = require("supertest");
const app = require("../app");

describe("Auth API", () => {
  const user = {
    email: "test@test.com",
    password: "123456",
  };

  // REGISTER SUCCESS
  it("should register a user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send(user);

    expect(res.statusCode).toBe(201);
  });

  // DUPLICATE USER
  it("should not allow duplicate user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send(user);

    expect(res.statusCode).toBe(409);
  });

  // LOGIN SUCCESS
  it("should login user", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send(user);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  // WRONG PASSWORD
  it("should fail with wrong password", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: user.email,
        password: "wrong",
      });

    expect(res.statusCode).toBe(401);
  });
});