import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import {UserModel} from './../models/UserModel';
import jwt from 'jsonwebtoken';
import { ResponseClient } from '../config/api';


export class AuthController{
    
    //[POST] /auth/register
    
    
    //[POST] /auth/login
    static async login(req: Request, res: Response): Promise<void>{
        try {
            const { email, password } = req.body;
            const user = await UserModel.findByEmail(email);
            if (!user) {
                res.json(
                    {
                        code: 404,
                        message: "User not found",
                        data: null
                    }
                );
                return;
            }

            if (!user.password) {
                res.status(401).json({
                    error: 'Invalid user data'
                });
                return;
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) res.json({
                code: 401,
                message: "Invalid password",
                data: null
            })
            // Tạo access token và refresh token
            const accessToken = jwt.sign(
                { id: user.id, email: user.email, role: user.role },
                process.env.ACCESS_TOKEN_SECRET as string,
                { expiresIn: '15m' }
            );
            const refreshToken = jwt.sign(
                { id: user.id, email: user.email, role: user.role },
                process.env.REFRESH_TOKEN_SECRET as string,
                { expiresIn: '7d' }
            );
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                maxAge: 7 * 24 * 60 * 60 * 1000 
            });
            res.cookie('accessToken', accessToken, {
                httpOnly: true,
                maxAge: 15 * 60 * 60 * 1000 
            });


            res.json({
                code: 200,
                message: "Login successful",
                data: { user: {
                    id: user.id,
                    fullName: user.fullName,
                    email: user.email,
                    role: user.role,
                    created_at: user.created_at
                },accessToken, refreshToken }
            });

        } catch (error) {
            res.status(400).json({ message: "Login failed", error });
        }
    }

    //[POST] /auth/refresh-token
    async refreshToken(req: Request, res: Response): Promise<void>{
        try {
            const refreshToken = req.cookies.refreshToken;
            if (!refreshToken) {
                res.status(401).json({ message: "No refresh token provided" });
                return;
            }

            const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET as string) as any;

            const newAccessToken = jwt.sign(
                { id: decoded.id, email: decoded.email, role: decoded.role },
                process.env.ACCESS_TOKEN_SECRET as string,
                { expiresIn: '15m' }
            );

            res.json({
                code: 200,
                message: "New access token generated",
                data: { accessToken: newAccessToken }
            })
        } catch (error) {
            res.json(ResponseClient.create(400, error, null));
        }
    }

    //[POST] /auth/logout
    async logout(req: Request, res: Response): Promise<void>{
        try {
            res.clearCookie('refreshToken');
            res.clearCookie('accessToken');
            res.json({
                code: 200,
                message: "Logout successful",
                data: null
            })
        } catch (error) {
            res.json({
                code: 400,
                message: error,
                data: null
            })
        }        
    }
}