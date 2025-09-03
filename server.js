require('dotenv').config();
const mongoose = require('mongoose');
const { createRedisClient } = require('./config/redis');
const app = require('./app');

const port = process.env.PORT || 4000;
let redisClient;

async function startServer() {
  try {
    // Connect to Redis
    redisClient = await createRedisClient();
    global.redisClient = redisClient; // make redis available globally

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/students-db');
    console.log('MongoDB connected');

    // Start server
    app.listen(port, () => {
      console.log(`Student CRUD API running on port ${port}`);
    });
  } catch (err) {
    console.error('Failed to initialize connections:', err);
    process.exit(1);
  }
}

startServer();
