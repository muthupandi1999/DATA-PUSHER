const mongoose = require("mongoose");
const Role = require("../../src/model/role");

beforeAll(async () => {
  const dbUri = "mongodb://localhost:27017/Data-pusher";
  await mongoose.connect(dbUri);
});

beforeEach(async () => {
  // Clear all collections before each test
  for (const collection in mongoose.connection.collections) {
    await mongoose.connection.collections[collection].deleteMany({});
  }

  // Ensure roles exist for tests
  await Role.create({ role_name: "Admin" });
  await Role.create({ role_name: "User" });
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});
