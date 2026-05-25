import express from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import { UserModel } from './db.js';
const app = express();
app.use(express.json());
const JWT_PASSWORD = '215152045';
app.post('/api/v1/signup', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    try {
        await UserModel.create({
            username: username,
            password: password,
        });
        res.json({
            message: 'User created successfully',
        });
    }
    catch (err) {
        res.status(500).json({
            message: 'Error creating user',
        });
    }
});
app.post('/api/v1/signin', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const existingUser = await UserModel.findOne({ username: username, password: password });
    if (existingUser) {
        const token = jwt.sign({
            id: existingUser._id,
        }, JWT_PASSWORD);
    }
    else {
        res.status(401).json({
            message: 'Invalid username or password',
        });
    }
});
app.post('/api/v1/content', (req, res) => {
});
app.post('/api/v1/signup', (req, res) => {
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
//# sourceMappingURL=index.js.map