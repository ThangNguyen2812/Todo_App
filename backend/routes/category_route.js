import express from 'express'
import {
    createCategory, 
    getCategory, 
    getCategoryById,
    deleteCategoryById
} from '../controllers/category_controller.js';
import { authUser } from '../middlewares/auth_middleware.js';

const route = express.Router();

// Protect all category routes
route.use(authUser);

//create category
route.post('/add', createCategory);

//get categories
route.get('/categories', getCategory);

//get category by ID
route.get('/categories/:id', getCategoryById);

//delete category by ID
route.delete('/delete/:id', deleteCategoryById);

export default route;