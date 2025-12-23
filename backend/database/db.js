import mongoose from "mongoose";
const connectDB = async () => {
    try{
        await mongoose.connect(`${process.env.MONGO_URI}/EKart`)
    } catch (error) {
        console.log("mongo error: ",error);
    }
}