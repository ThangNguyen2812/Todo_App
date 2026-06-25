import express from 'express'
import { createTodo, getTodo, getById, updateTodo, toggleTodo, deleteTodo } from '../controllers/todo_controller.js';
import { authUser } from '../middlewares/auth_middleware.js';

const route = express.Router();

// Protect all todo routes
route.use(authUser);


//create todo
route.post('/add', createTodo)

//get todos
route.get('/todos', getTodo)
//get todo by ID
route.get('/todos/:id', getById)

//update by ID
route.put('/update/:id', updateTodo)

//toggle todo
route.put('/update/:id/toggle', toggleTodo)

//delete todo
route.delete('/delete/:id', deleteTodo)

export default route;