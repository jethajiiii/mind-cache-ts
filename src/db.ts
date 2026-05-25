import mongoose, {model, Schema} from 'mongoose';

mongoose.connect('mongodb://127.0.0.1:27017/memoryCache'); 

const userSchema = new Schema({
    username: {type:String, required:true},
    password: String,
})



const contentSchema = new Schema({
    title: {type:String, required:true},
    link: String,
    tags: [{type:mongoose.Types .ObjectId, ref:'Tag'}],
    userId: {type: Schema.Types.ObjectId, ref:'User', required:true},
})



export const ContentModel = model('Content', contentSchema);
export const UserModel = model('User', userSchema); 