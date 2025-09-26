const app = require("./app");
const connectDB = require("./config/db");
const createRedisClient = require('./config/redis');
require('dotenv').config();
const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/Data-pusher";

const startServer = async () => {
  try {
    await connectDB(MONGO_URI);
    // await createRedisClient()
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

startServer();
