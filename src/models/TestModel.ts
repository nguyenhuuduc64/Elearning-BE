import { ResponseClient } from "./../config/api";
import { BaseModel } from "./common/BaseModel";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export interface ITest extends RowDataPacket {
  id?: number;
  title: string;
  course_id: number;
  created_at?: Date;
  updated_at?: Date;
  instructor_name?: string;
}

export class TestModel extends BaseModel {
  static tableName = "tests";

  static async createTable(): Promise<void> {
    await this.query(`
      CREATE TABLE IF NOT EXISTS tests (
        id INT AUTO_INCREMENT PRIMARY KEY, 
        title VARCHAR(255) NOT NULL, 
        course_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, 
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, 
        FOREIGN KEY (course_id) REFERENCES courses(id)
      )`
    );
    console.log("✅ Courses table ready");
  }

 

  static async findAll(): Promise<ITest[]> {
    const rows = await super.findAll();
    return rows as ITest[];
  }

  static async findById(id: number): Promise<ITest | null> {
    const row = await super.findOne("id = ?", [id]);
    return row as ITest | null;
  }

  static async create(test: Omit<ITest, "id" | "created_at" | "updated_at">): Promise<ITest| null> {
    const result = await this.query(
      "INSERT INTO tests (title, course_id) VALUES (?, ?)",
      [test.title, test.course_id]
    );
    const newId: number = (result as unknown as import("mysql2").ResultSetHeader).insertId;
    const newTest = await this.findById(newId);
    return newTest ;
  }

  static async update(test: Partial<ITest>): Promise<ITest|null> {
    
    const { id, ...updateTest } = test;
    const fields = Object.keys(updateTest).map(key => `${key} = ?`).join(", ");

    const values = Object.values(updateTest);
    await this.query(`UPDATE courses SET ${fields} where id = ?`, [...values, id]);
    const testReturn = await this.findById(test.id as number);
    return testReturn;
  }
  
  static async delete(id: number): Promise<void> {
    console.log("id", id)
    await this.query(`DELETE FROM courses WHERE id = ?`, [id]);
  }

  static async findByCourseId(course_id: number) {
    const rows = await this.query(
        "SELECT * FROM tests WHERE course_id = ?", 
        [course_id]
    );
    return rows;  // 👉 rows chính là Array<Test>
  }


}

 