import express from "express";
import { addUser, loginUser } from "../controllers/user_controller.js";
import { authUser } from "../middlewares/auth_middleware.js";


const route = express.Router();

//Regiser user
route.post("/add", addUser)

//Login user
route.post('/login', loginUser)


export default route;