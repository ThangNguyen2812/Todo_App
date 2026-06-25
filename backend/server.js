import express from 'express'
import todo_route from './routes/todo_route.js'
import user_route from './routes/user_route.js'
import category_route from './routes/category_route.js'
import connectDB from './config/db.js'
import dotenv from 'dotenv'
import cors from 'cors'
import { errorHandler } from './middlewares/error_middleware.js'


dotenv.config()

const app = express();

//Middleware
app.use(cors());
app.use(express.json());

connectDB();

//Todo route
app.use("/todo", todo_route)

//User route
app.use("/user", user_route)

//Category route
app.use("/category", category_route)

//Error handler
app.use(errorHandler)

//Connect server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running`);
})