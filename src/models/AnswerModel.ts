// ...existing code...
import { BaseModel } from "./common/BaseModel";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export interface IAnswer extends RowDataPacket {
  id?: number;
  question_id: number;
  content: string;
  is_correct: number;
  created_at?: Date;
  updated_at?: Date;
}

export class AnswerModel extends BaseModel {
  static tableName = "answers";

  static async createTable(): Promise<void> {
    await this.query(`
      CREATE TABLE IF NOT EXISTS ${this.tableName} (
        id INT AUTO_INCREMENT PRIMARY KEY,
        question_id INT NOT NULL,
        content TEXT NOT NULL,
        is_correct BOOLEAN NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
      )`
    );
    console.log("✅ Questions table ready");
  }

  static async findAll(): Promise<IAnswer[]> {
    const rows = await super.findAll();
    return rows as IAnswer[];
  }

  static async findById(id: number): Promise<IAnswer | null> {
    const row = await super.findOne("id = ?", [id]);
    return row as IAnswer | null;
  }

  static async create(answer: Omit<IAnswer, "id" | "created_at" | "updated_at">): Promise<IAnswer | null> {
    const result = await this.query(
      `INSERT INTO ${this.tableName} (question_id, content, is_correct) VALUES (?, ?, ?)`,
      [answer.question_id, answer.content, answer.is_correct]
    );
    console.log(result)
    const newId: number = (result as ResultSetHeader).insertId;
    return await this.findById(newId);
  }

  static async update(answer: Partial<IAnswer>): Promise<IAnswer | null> {
    if (!answer.id) throw new Error("Missing id for update");

    const { id, ...rest } = answer;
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

  static async delete(id: number| undefined): Promise<void> {
    await this.query(`DELETE FROM ${this.tableName} WHERE id = ?`, [id]);
  }

  static async findByQuestionId(questionId: number) {
      const rows = await this.query(
          "SELECT * FROM answers WHERE question_id = ?",
          [questionId]
      );

      return rows as IAnswer[];
  }

  static async deleteByQuestionId(questionId: number){
    const rows = await this.query("DELETE FROM answers WHERE question_id = ?", [questionId]);
    return rows as IAnswer[];
  }
}