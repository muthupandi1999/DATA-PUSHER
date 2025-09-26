const request = require("supertest");
const app = require("../../app");

describe("Auth API", () => {
  test("should register a new user", async () => {
    const res = await request(app)
      .post("/v1/auth/register")
      .send({
        email: "test@example.com",
        password: "securepass",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.email).toBe("test@example.com");
  });

  test("should login with valid credentials", async () => {
    await request(app).post("/v1/auth/register").send({
      email: "login@example.com",
      password: "mypassword",
    });

    const res = await request(app).post("/v1/auth/login").send({
      email: "login@example.com",
      password: "mypassword",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
  });

  test("should logout with valid token", async () => {
    const reg = await request(app).post("/v1/auth/register").send({
      email: "logout@example.com",
      password: "mypassword",
    });

    const login = await request(app).post("/v1/auth/login").send({
      email: "logout@example.com",
      password: "mypassword",
    });

    const token = login.body.token;

    const res = await request(app)
      .post("/v1/auth/logout")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
