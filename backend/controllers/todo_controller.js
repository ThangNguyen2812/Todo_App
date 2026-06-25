import todo_model from "../models/todo_models.js"
import mongoose from "mongoose";
import { asyncHandler } from "../middlewares/asyncHandler.js";



//POST Api
export const createTodo = asyncHandler(async (req,res)=>{
    const {title, description, category} = req.body;
    
    //validation
    if (!title || title.trim() === ""){
        return res.status(400).json({
            success: false,
            message: "Title is required"
        })
    }

    const todo = await todo_model.create({
        title,
        description,
        category: category || null,
        user: req.user._id
        
    })

    return res.status(201).json({
        success: true,
        message: "Todo created successfully",
        data: todo
    })

})

//GET Api
export const getTodo = asyncHandler(async (req,res) =>{
    //Query Param
    const {search,sort,page = 1, limit = 5} = req.query;

    //Base query
    let query = { user: req.user._id };

    //Search by title
    if(search){
        query.title = {
            $regex: search, 
            $options: 'i'
        }
    }

    //Sorting
    let sortOption = {};
    if(sort === "asc") sortOption.createdAt =1;
    else sortOption.createdAt = -1;

    //Pagination
    const skip = (page - 1) * limit;

    const todos = await todo_model.find(query)
        .sort(sortOption)
        .skip(skip)
        .limit(limit);

    const totalTodos = await todo_model.countDocuments(query);

    return res.status(200).json({
        success: true,
        message: "Todos fetched successfully",
        data: todos,
        total: totalTodos,
        page: Number(page),
        limit: Number(limit)
    })
})

//GET by ID Api
export const getById = asyncHandler(async(req,res) =>{
    const {id} = req.params;

    //Validation
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(400).json({
            success: false,
            message: "Invalid todo id"
        })
    }

    const todo = await todo_model.findById(id);
    if(!todo || todo.user.toString() !== req.user._id.toString())
    {
        return res.status(404).json({
            success: false,
            message: "Todo not found"
        })
    }


    return res.status(200).json({
        success: true,
        message: "Todo fetched successfully",
        data: todo
    })
})

//PUT Api
export const updateTodo = asyncHandler(async (req,res) =>{
        const {id} = req.params;
        const {title, description, category, status} = req.body;

        //Validation
        if(!mongoose.Types.ObjectId.isValid(id))
        {
            return res.status(400).json({
                success: false,
                message: "Invalid todo id"
            })
        }

        //Valid Input 
        if (!title || title.trim() === ""){
            return res.status(400).json({
                success: false,
                message: "Title is required"
            })
        }

        //update todo
        const todo = await todo_model.findOneAndUpdate(
            { _id: id, user: req.user._id },
            {
                title,
                description,
                category: category === undefined ? undefined : (category || null),
                status
            },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        //if not found 
        if(!todo)
        {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Todo updated successfully",
            data: todo
        })

        
})

//PUT toggle Api
export const toggleTodo = asyncHandler(async (req,res) =>{
        const {id} = req.params;

        //Validation
        if(!mongoose.Types.ObjectId.isValid(id))
        {
            return res.status(400).json({
                success: false,
                message: "Invalid todo id"
            })
        }

        const todo = await todo_model.findOne({ _id: id, user: req.user._id });
        if(!todo)
        {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            })
        }

        //toggle todo
        todo.status = todo.status === "completed" ? "pending" : "completed";
        await todo.save();



        return res.status(200).json({
            success: true,
            message: "Todo toggled successfully",
            data: todo
        })
})

//DELETE Api
export const deleteTodo = asyncHandler(async (req,res) =>{
        const {id} = req.params;

        //Validation
        if(!mongoose.Types.ObjectId.isValid(id))
        {
            return res.status(400).json({
                success: false,
                message: "Invalid todo id"
            })
        }

        const todo = await todo_model.findOne({ _id: id, user: req.user._id });
        if(!todo)
        {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            })
        }

        //delete todo
        await todo.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Todo deleted successfully",
        })
})
