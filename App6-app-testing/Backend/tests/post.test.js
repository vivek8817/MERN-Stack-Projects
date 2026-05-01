const request = require("supertest");
const app = require("../app");

describe("Post CRUD API", () => {
  let postId;

  // CREATE
  it("should create a post", async () => {
    const res = await request(app)
      .post("/api/posts")
      .send({ title: "Test Post" });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");

    postId = res.body.id;
  });

  // GET
  it("should get all posts", async () => {
    const res = await request(app).get("/api/posts");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // UPDATE
  it("should update a post", async () => {
    const res = await request(app)
      .patch(`/api/posts/${postId}`)
      .send({ title: "Updated Post" });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Updated Post");
  });

  // DELETE
  it("should delete a post", async () => {
    const res = await request(app).delete(`/api/posts/${postId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Deleted");
  });
});