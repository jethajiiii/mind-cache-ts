import mongoose, { model, Schema } from 'mongoose';
mongoose.connect('mongodb://127.0.0.1:27017/memoryCache');
const userSchema = new Schema({
    username: { type: String, required: true },
    password: String,
});
export const UserModel = model('User', userSchema);
//# sourceMappingURL=db.js.map