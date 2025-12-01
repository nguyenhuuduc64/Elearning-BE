import mysql from "mysql2/promise";
import "dotenv/config";

// Chỉ export pool, KHÔNG import models ở đây
export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "3306"),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "elearning",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Hàm test connection độc lập
export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Database connected successfully!");
    connection.release();
    return true;
  } catch (error: any) {
    console.log("❌ Database connection failed:", error.message);
    return false;
  }
}