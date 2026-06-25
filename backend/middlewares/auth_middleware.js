import jwt from "jsonwebtoken";
import user_model from "../models/user_models.js";
import {asyncHandler} from "../middlewares/asyncHandler.js";

export const authUser = asyncHandler(async(req,res,next)=>{
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer"))
    {
        try {
            token = req.headers.authorization.split(" ")[1];
        
            //Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //Fetch user info
        req.user = await user_model.findById(decoded.id).select("-password");

        return next();

        } catch(error){
            console.error(error)
            res.status(401).json({
                success: false,
                message: "Not authorized token failed"
            })
        }
    }else{
        res.status(401).json({
            success: false,
            message: "Not authorized, no token provided"
        })
    }
})