module.exports = {
    testEnvironment: "node",
    testMatch: ["**/test/integration/**/*.test.js"],
    setupFilesAfterEnv: ["<rootDir>/test/setup.js"],
    testTimeout: 20000, // increase timeout for DB ops
  };
  