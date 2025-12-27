import { User } from "../database/userModel.js"; // db user sechema
import bcryptjs from "bcryptjs"; // for encryption

export const register =async(req,res)=>{
    try{
        const {firstName,lastName,email,password} = req.body;
        console.log(firstName);
        if(!firstName || !lastName || !email || !password){
            return res.status(400).json({
                success:false,
                message:'All field are required'
            })
        }
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({
                sucess:false,
                message:'User already exists'
            })
        }
        const hashedPassword  = await bcryptjs.hash(password,10)
        const newUser = await User.create({
            firstName,lastName,email,vpass:password,password:hashedPassword
        })
        // await newUser.save()
        return res.status(500).json({
            success:true,
            message:'User Registered',
            user:newUser
        })
    } catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}