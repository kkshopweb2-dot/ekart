import { User } from "../database/userModel.js"; // db user sechema
import { emailVerify } from "../emailVerify/emailVerify.js"; // to send email for verifiication
import bcryptjs from "bcryptjs"; // for encryption
import jwt from "jsonwebtoken"; // for tokenization
import "dotenv/config"; // for .env access

export const register = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'All field are required'
            })
        }
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({
                sucess: false,
                message: 'User already exists'
            })
        }
        const hashedPassword = await bcryptjs.hash(password, 10)
        const newUser = await User.create({
            firstName, lastName, email, vpass: password, password: hashedPassword
        });
        const token = jwt.sign({ id: newUser._id }, process.env.SECRET_KEY, { expiresIn: '10m' });
        const d = await emailVerify(token, email); // send email to verify 
        // console.log(d);
        newUser.token = token;

        // await newUser.save()
        return res.status(201).json({
            success: true,
            message: 'User Registered',
            user: newUser
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const verifyLink = async (req, res) => {
    try {
        const token = req.params.id;
        if(!token){
            return res.status(400).json({
                success: false,
                message: 'Authorisation token is missing or invalid'
            });
        }
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.SECRET_KEY);
        } catch (error) {
            if (error.name === "TokenExpiredError") {
                return res.status(400).json({
                    success: false,
                    message: "Token expired"
                });
            }
            return res.status(400).json({
                success: false,
                message: "Token Verification Failed"
            });
        }
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(400).json({
                success: false,
                messsage: "User not Found"
            });
        }
        user.token = null;
        user.isVerified = true;
        await user.save();
        return res.status(200).json({
            success:true,
            message:"Email Verified."
        })
    } catch (error) {
       return res.status(500).json({
            success:false,
            message:error.message
        });
    }
}

export const verify = async (req, res) => {
    try {
        const authHeader = req.headers.authorization // to get request header for authorisation
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(400).json({
                success: false,
                message: 'Authorisation token is missing or invalid'
            })
        }
        const arr = authHeader.split(" ");
        const token = arr[1] // to get token 
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.SECRET_KEY);

        } catch (error) {
            if (error.name === "TokenExpiredError") {
                return res.status(400).json({
                    success: false,
                    message: "Token expired"
                });
            }
            return res.status(400).json({
                success: false,
                message: "Token Verification Failed"
            });
        }
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(400).json({
                success: false,
                messsage: "User not Found"
            });
        }
        user.token = null;
        user.isVerified = true;
        await user.save();
        return res.status(200).json({
            success:true,
            message:"Email Verified."
        });
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        });
    }
}

export const login = async (req,res) => {
    try {
        const {email,password} = req.body;
        if(!email||!password){
            return res.status(400).json({
                success:false,
                message:'All Field required'
            });
        }
        
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message,
        })
    }
}