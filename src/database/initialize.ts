import { CourseModel } from "../models/CourseModel";
import { UserModel } from "../models/UserModel";
import { TestModel } from "../models/TestModel";
import { QuestionModel } from "../models/QuestionModel";
import { AnswerModel } from "../models/AnswerModel";

export async function initializeDatabase() {
  try {
    console.log("🔧 Initializing database tables...");

    // Tạo bảng users
    await UserModel.createTable();
    await CourseModel.createTable();
    await TestModel.createTable();
    await QuestionModel.createTable();
    await AnswerModel.createTable();


    console.log("🎯 Database initialization completed successfully!");
  } catch (error: any) {
    console.log("❌ Database initialization failed:", error.message);
  }
}