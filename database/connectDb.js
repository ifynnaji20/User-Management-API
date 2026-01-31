const { connect } = require('../app');
const connPool = require('../config/env.config');
const connectSequelize = require('./connectSequelize');

const connectDB = async () => {
  try {
    const connection = await connPool.getConnection();
    connectSequelize();
    console.log("Data connected successfully");
    connection.release();  //Returns the connection back to the pool
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

module.exports = connectDB;