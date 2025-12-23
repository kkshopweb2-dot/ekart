import { User } from "../database/userModel.js";

export const register =async(req,res)=>{
    try{
        const {firstName,lastName,email,password} = req.body;
        if(!firstName || !lastName || !email || !password){
            res.status(400).json({
                success:false,
                message:'All field are required'
            })
        }
        const user = await User.findONe({email});
        if(user){
            res.status(400).json({
                sucess:false,
                message:'User already exists'
            })
        }
        const newUser = await User.create({
            firstName,lastName,email,password
        })
        await newUser.save()
        return res.status(201).json({
            success:true,
            message:'User Registered',
            user:newUser
        })
    } catch(error){
        return res.status(201).json({
            success:false,
            message:error.message
        })
    }
}