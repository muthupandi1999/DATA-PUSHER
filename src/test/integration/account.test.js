const request = require("supertest");
const app = require("../../app");

const registerAndLogin = async () => {
  const email = `acc${Date.now()}@example.com`;
  await request(app).post("/v1/auth/register").send({
    email,
    password: "pass123",
  });

  const login = await request(app).post("/v1/auth/login").send({
    email,
    password: "pass123",
  });

  return login.body.token;
};

describe("Accounts API", () => {
  test("should create a new account", async () => {
    const token = await registerAndLogin();

    const res = await request(app)
      .post("/v1/account/create")
      .set("Authorization", `Bearer ${token}`)
      .send({
        account_name: "Test Account",
        website: "www.test.com",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.account_name).toBe("Test Account");
  });

  test("should fetch accounts with pagination", async () => {
    const token = await registerAndLogin();

    await request(app)
      .post("/v1/account/create")
      .set("Authorization", `Bearer ${token}`)
      .send({
        account_name: "Paginated Account",
        website: "www.page.com",
      });

    const res = await request(app)
      .get("/v1/account?index=1&limit=5")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});
