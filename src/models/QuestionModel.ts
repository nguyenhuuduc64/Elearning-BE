// ...existing code...
import { BaseModel } from "./common/BaseModel";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export interface IQuestion extends RowDataPacket {
  id?: number;
  test_id: number;
  content: string;
  created_at?: Date;
  updated_at?: Date;
}

export class QuestionModel extends BaseModel {
  static tableName = "questions";

  static async createTable(): Promise<void> {
    await this.query(`
      CREATE TABLE IF NOT EXISTS ${this.tableName} (
        id INT AUTO_INCREMENT PRIMARY KEY,
        test_id INT NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (test_id) REFERENCES tests(id) ON DELETE CASCADE
      )`
    );
    console.log("✅ Questions table ready");
  }

  static async findAll(): Promise<IQuestion[]> {
    const rows = await super.findAll();
    return rows as IQuestion[];
  }

  static async findById(id: number): Promise<IQuestion | null> {
    const row = await super.findOne("id = ?", [id]);
    return row as IQuestion | null;
  }

  static async create(question: Omit<IQuestion, "id" | "created_at" | "updated_at">): Promise<IQuestion | null> {
    const result = await this.query(
      `INSERT INTO ${this.tableName} (test_id, content) VALUES (?, ?)`,
      [question.test_id, question.content]
    );
    const newId: number = (result as unknown as import("mysql2").ResultSetHeader).insertId;

    return await this.findById(newId);
  }

  static async update(question: Partial<IQuestion>): Promise<IQuestion | null> {
    if (!question.id) throw new Error("Missing id for update");

    const { id, ...rest } = question;
    const updates = Object.entries(rest)
      .filter(([, value]) => value !== undefined)
      .map(([key]) => `${key} = ?`);

    if (updates.length === 0) return await this.findById(id);

    const values = Object.entries(rest)
      .filter(([, value]) => value !== undefined)
      .map(([, value]) => value as any);

    await this.query(`UPDATE ${this.tableName} SET ${updates.join(", ")} WHERE id = ?`, [...values, id]);
    return await this.findById(id);
  }

  static async delete(id: number): Promise<void> {
    await this.query(`DELETE FROM ${this.tableName} WHERE id = ?`, [id]);
  }


  static async getQuestionByTestId(testId: string) {
    return this.query("SELECT * FROM questions WHERE test_id = ?", [testId]);
  }

  static async deleteByTestId(testId: number){
    const rows = await this.query("DELETE FROM questions WHERE test_id = ?", [testId]);
    return rows as IQuestion[];
  }


}