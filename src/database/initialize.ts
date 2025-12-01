import { CourseModel } from "../models/CourseModel";
import { UserModel } from "../models/UserModel";

export async function initializeDatabase() {
  try {
    console.log("🔧 Initializing database tables...");

    // Tạo bảng users
    await UserModel.createTable();
    await CourseModel.createTable();

    console.log("🎯 Database initialization completed successfully!");
  } catch (error: any) {
    console.log("❌ Database initialization failed:", error.message);
  }
}