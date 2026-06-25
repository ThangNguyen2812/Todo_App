import user_model from "../models/user_models.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import jwt from "jsonwebtoken";


//Generate JWT Token
export const generateToken = (id) => {
    return jwt.sign(
        {id}, 
        process.env.JWT_SECRET, 
        {expiresIn: "1h"}
    );
}

//Register Api
export const addUser = asyncHandler(async (req,res)=>{
    const {userName, password, email} = req.body;

    //validate input
    if(!userName || userName.trim() === "")
    {
        return res.status(400).json({
            success: false,
            message: "Username is required"
        })
    }
    if(!password || password.trim() === "")
    {
        return res.status(400).json({
            success: false,
            message: "Password is required"
        })
    }
    if(!email || email.trim() === "")
    {
        return res.status(400).json({
            success: false,
            message: "Email is required"
        })
    }

    const userExists = await user_model.findOne({$or: [{email}, {userName}]});
    if (userExists)
    {
        return res.status(400).json({
            success: false,
            message: "Email or username already exists"
        })
    }

    const user = await user_model.create({
        userName,
        password,
        email
    })

    return res.status(201).json({
        success: true,
        message: "User created successfully",
        data: {
            user,
            token: generateToken(user._id)
        }
    })
})

//Login Api
export const loginUser = asyncHandler(async (req,res)=>{
    const {userName, password} = req.body;

    if (!userName || !password){
        return res.status(400).json({
            success: false,
            message: "Username and password are required"
        })
    }

    const user = await user_model.findOne({userName})
    if(user && (await user.comparePassword(password))){

        console.log("Login successfully")
        return res.status(200).json({
            success: true,
            message: "Login successfully",
            data: {
                user,
                token: generateToken(user._id)
            }
        })
    }   
    else{
        return res.status(401).json({
            success: false,
            message: "Invalid UserName or Password"
        })
    }
})





