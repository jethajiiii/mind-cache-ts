import express from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import {UserModel, ContentModel} from './db.js'; 
import { JWT_PASSWORD } from './config.js';
import { contentMiddleware } from './middleware.js';

const app = express();
app.use(express.json());



app.post('/api/v1/signup', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password; 

    try{
        await UserModel.create({
        username: username,
        password: password,
    })

    res.json({
        message: 'User created successfully',
    })
    }catch(err){
        res.status(500).json({
            message: 'Error creating user',
        })
    }
})
app.post('/api/v1/signin', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const existingUser = await UserModel.findOne({username: username, password: password});

    if(existingUser){
        const token = jwt.sign({
            id: existingUser._id,
        }, JWT_PASSWORD, )
    }else{
        res.status(401).json({
            message: 'Invalid username or password',
        })
    }
})
app.post('/api/v1/content', contentMiddleware, async (req, res) => {
    const link = req.body.link;
    const title = req.body.title;

    await ContentModel.create({
        title: title,
        link: link,
         // @ts-ignore
        userId: req.userId,
        tags: [],
    })

    res.json({
        message: 'Content created successfully',
    })


})
app.delete('/api/v1/content/:id', contentMiddleware, async (req, res) => {
    const contentId = req.body.contentId;
    
    await ContentModel.deleteOne({  _id: contentId, 
        // @ts-ignore
        userId: req.userId, }); 

    res.json({
        message: 'Content deleted successfully',
    })

})



app.listen(3000, () => {
    console.log('Server is running on port 3000');
}   )