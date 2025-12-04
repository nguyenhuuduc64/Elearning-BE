import { ResponseClient } from "./../config/api";
import { BaseModel } from "./common/BaseModel";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export interface ICourse extends RowDataPacket {
  id?: number;
  title: string;
  description?: string;
  instructor_id: number;
  created_at?: Date;
  updated_at?: Date;
  instructor_name?: string;
}

export class CourseModel extends BaseModel {
  static tableName = "courses";

  static async createTable(): Promise<void> {
    await this.query(`
      CREATE TABLE IF NOT EXISTS courses (
        id INT AUTO_INCREMENT PRIMARY KEY, 
        title VARCHAR(255) NOT NULL, 
        description TEXT, 
        instructor_id INT, 
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, 
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, 
        FOREIGN KEY (instructor_id) REFERENCES users(id)
      )`
    );
    console.log("✅ Courses table ready");
  }

 

  static async findAll(): Promise<ICourse[]> {
    const rows = await super.findAll();
    return rows as ICourse[];
  }

  static async findById(id: number): Promise<ICourse | null> {
    const row = await super.findOne("id = ?", [id]);
    return row as ICourse | null;
  }

  static async create(course: Omit<ICourse, "id" | "created_at" | "updated_at">): Promise<ICourse| null> {
    console.log("Creating course with data:", course);
    const result = await this.query(
      "INSERT INTO courses (title, description, instructor_id) VALUES (?, ?, ?)",
      [course.title, course.description, course.instructor_id]
    );
    const newId: number = (result as unknown as import("mysql2").ResultSetHeader).insertId;
    const newCourse = await this.findById(newId);
    console.log("New course created:", newCourse);
    return newCourse ;
  }

  static async update(course: Partial<ICourse>): Promise<ICourse|null> {
    
    const { id, ...updateCourse } = course;
    const fields = Object.keys(updateCourse).map(key => `${key} = ?`).join(", ");

    const values = Object.values(updateCourse);
    console.log("fiels", fields)
    console.log("values", values)
    await this.query(`UPDATE courses SET ${fields} where id = ?`, [...values, id]);
    const courseReturn = await this.findById(course.id as number);
    return courseReturn;
  
  }
  
  static async delete(id: number): Promise<void> {
    await this.query(`DELETE FROM courses WHERE id = ?`, [id]);
  }
}