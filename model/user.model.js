import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'User Name is required'],
        trim: true,
        minlenght: 2,
        maxlenght: 50,
    },
    email: {
        type: String,
        required: [true, 'User Email Is required'],
        unique: true,
        trim: true,
        lowercase:true,
        match: [/\S+@\S+\.\S+/, 'please enter valid email address'],
    },
    password:{
        type: String,
        required:[true, 'user password is required'],
        trim: true,
        minlenght: 6,
    }
}, {timestamps: true});


const User = mongoose.model('User', userSchema)

export default User;