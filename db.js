const mongoose = require("mongoose");
const mysql = require("mysql2");
require("dotenv").config();

const connectMongo = async () => {
  try {
    // The await is crucial here!
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err); // <--- This will tell us WHY it failed
    process.exit(1); // Stop the app if DB fails
  }
};

// 2. MySQL Connection Pool
const mysqlPool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Convert pool to support promises (async/await)
const mysqlPromise = mysqlPool.promise();

module.exports = { connectMongo, mysqlPromise };
