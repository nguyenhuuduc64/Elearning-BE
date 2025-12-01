import { Request, Response, NextFunction } from 'express';
import { ResponseClient } from "@src/config/api";
import jwt from 'jsonwebtoken';

export const authModdileWare = (req: Request, res: Response, next: NextFunction) => {
    const token = req.cookies.accessToken || '';

    if (!token) {
        return res.json(ResponseClient.create(401, "Access token required", null));
    }

    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string) as any;
        req.user = decoded;
        next();
    } catch (error) {
        res.json(ResponseClient.create(403, "Invalid access token", null));
    }
}