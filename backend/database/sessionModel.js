import mongoose from "mongoose";
const sessionScheme = new mongoose.Schema({
    userIn:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    }
}, { timestamps: true })

export const User = mongoose.model("Session", sessionScheme);