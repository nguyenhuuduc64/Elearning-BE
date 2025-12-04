import { RowDataPacket } from "mysql2";
import { pool } from "../../database/mysql-conection";

export abstract class BaseModel {
  protected static tableName: string;
  protected static async query<T = any>(sql: string, params: any[] = []): Promise<T[]> {
    const sanitizedParams = params.map((param) => {      
      if (param === undefined || param === null) return null;
      if (typeof param === 'string') {
        const trimmed = param.trim();
        return trimmed === '' ? null : trimmed;
      }
      return param;
    });

    try {
      const [rows] = await pool.execute<RowDataPacket[]>(sql, sanitizedParams);
      return rows as T[];
    } catch (error) {
      console.error('Database Query Error:', error);
      throw error;
    }
  }


  protected static async findOne(where: string, params: any[]) {
    const [rows] = await pool.execute(
      `SELECT * FROM ${this.tableName} WHERE ${where} LIMIT 1`,
      params
    );
    return (rows as any[])[0];
  }

  protected static async findAll(where: string = "1=1", params: any[] = []) {
    const [rows] = await pool.execute(
      `SELECT * FROM ${this.tableName} WHERE ${where}`,
      params
    );
    return rows;
  }
}