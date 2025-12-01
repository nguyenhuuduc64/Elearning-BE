import { BaseModel } from "./common/BaseModel";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export interface IUser extends RowDataPacket {
  id?: number;
  fullName: string;
  email: string;
  password: string | null;
  role?: string | null;
  created_at?: Date | null;
}

export class UserModel extends BaseModel {
  static tableName = "users";

  static async createTable(): Promise<void> {
    await this.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullName VARCHAR(100) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) DEFAULT 'student',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✅ Users table ready");
  }

  

  static async findAll(): Promise<IUser[]> {
    const rows = await super.findAll();
    return rows as IUser[];
  }

  static async findById(id: number): Promise<IUser | null> {
    const row = await super.findOne("id = ?", [id]);
    return row as IUser | null;
  }

  static async findByEmail(email: string): Promise<IUser | null> {
    const row = await super.findOne("email = ?", [email]);
    return row as IUser | null;
  }

  static async create(user: Omit<IUser, "id" | "created_at">): Promise<IUser> {
  const insertData = {
    fullName: user.fullName || '',
    email: user.email || '',
    role: user.role || 'student',
    password: user.password || ''
  };

  const result = await this.query(
    "INSERT INTO users (fullName, email, role, password) VALUES (?, ?, ?, ?)",
    [
      insertData.fullName.trim(),
      insertData.email.trim(),
      insertData.role,
      insertData.password
    ]
  ) as ResultSetHeader;

  const newUser = await this.findById(result.insertId);
  
  if (!newUser) {
    throw new Error("Failed to retrieve created user");
  }

  return newUser;
}

  static async update(id: number, user: Partial<IUser>): Promise<void> {
    const fields = Object.keys(user).map(key => `${key} = ?`).join(", ");
    const values = Object.values(user);
    values.push(id);
    await this.query(`UPDATE users SET ${fields} WHERE id = ?`, values);
  }

  static async delete(id: number): Promise<void> {
    await this.query("DELETE FROM users WHERE id = ?", [id]);
  }
}