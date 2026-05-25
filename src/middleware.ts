import { type Request, type Response, type NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_PASSWORD } from './config.js';

export const contentMiddleware = (req:Request, res:Response, next:NextFunction) => {
    const token = req.headers['authorization'];
    const decoded = jwt.verify(token as string, JWT_PASSWORD);

    if(decoded){
        // @ts-ignore
        req.userId = decoded.id;
        next();
    }else{
        res.status(401).json({
            message: 'Unauthorized',
        })
    }
} 