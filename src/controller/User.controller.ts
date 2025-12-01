
import Jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import { UserModel } from "../models/UserModel";
import { IUser } from "../models/UserModel";
import { APIResponse, ResponseClient } from "../config/api";
import { ResultSetHeader } from 'mysql2';
import bcrypt from 'bcrypt';

const saltRounds = 10;

export class UserController {
  static async getAllUsers(req: Request,res: Response): Promise<void> {
    try {
      const users = await UserModel.findAll();
      const response = {
        code: 200,
        data: users,
        message: "Users retrieved successfully"
      }
      res.json(response);
    } catch (error) {
      const response = {
        code: 400,
        data: [],
        message: "Failed to retrieve users"
      
      }
      res.json(response);
    }
  }

  static async createUser(req: Request, res: Response): Promise<void> {
    try {
      const newUser = req.body as IUser;
      if (!newUser.password) {
        res.json(ResponseClient.create(400, "Password is required", null))
        return;
      }

      const hashedPassword = await bcrypt.hash(newUser.password, saltRounds);
      newUser.password = hashedPassword;
      const result = await UserModel.create(newUser);

      //tao access token va refresh token
      const accessToken = Jwt.sign(
        { id: result.id, email: result.email, role: result.role },
        process.env.ACCESS_TOKEN_SECRET as string,
        { expiresIn: '15m' }
      );
      const refreshToken = Jwt.sign(
        { id: result.id, email: result.email, role: result.role },
        process.env.REFRESH_TOKEN_SECRET as string,
        { expiresIn: '7d' }
      );
      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });
      res.cookie('accessToken', accessToken, {
        httpOnly: true,
        maxAge: 15 * 60 * 1000 // 15 minutes
      });
      
      res.json(ResponseClient.create(200, "User created successfully", result))
    } catch (error) {
      console.error("Create User Error:", error);
      res.json(ResponseClient.create(400, error, null))
    }
  }

  static async updateUser(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.params.id;
      const updatedUser = req.body as IUser;
      await UserModel.update(parseInt(userId), updatedUser);
      const user = await UserModel.findById(parseInt(userId));
      res.json(ResponseClient.create(200, "User updated successfully", user))
    } catch (error) {
      res.json(ResponseClient.create(400, "Failed to update user", null))
    }

  }

  static async deleteUser(req: Request, res: Response): Promise<void>{
    try {
      const userId = req.params.id;
      await UserModel.delete(parseInt(userId));
      res.json(ResponseClient.create(200, "User deleted successfully", null))
    } catch (error) {
      res.json(ResponseClient.create(400, "Failed to delete user", null))
    }
  }
}