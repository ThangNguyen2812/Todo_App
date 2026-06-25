import category_model from "../models/category_models.js"
import mongoose from "mongoose";
import { asyncHandler } from "../middlewares/asyncHandler.js";

//POST Api
export const createCategory = asyncHandler(async (req,res) =>{
    const {name, todo} = req.body;

    //validation
    if (!name || name.trim() === ""){
        return res.status(400).json({
            success: false,
            message: "Category name is required"
        })
    }

    // Check if category name is already used by this specific user
    const existingCategory = await category_model.findOne({
        name: name.trim(),
        user: req.user._id
    });
    if (existingCategory) {
        return res.status(400).json({
            success: false,
            message: "Category with this name already exists"
        });
    }

    const category = await category_model.create({
        name: name.trim(),
        todo,
        user: req.user._id
    })

    return res.status(201).json({
        success: true,
        message: "Category created successfully",
        data: category
    })
})

//GET Api
export const getCategory = asyncHandler(async (req,res) =>{
    const categories = await category_model.find({ user: req.user._id });
    return res.status(200).json({
        success: true,
        message: "Categories fetched successfully",
        data: categories
    })
})

//GET by ID Api
export const getCategoryById = asyncHandler(async (req,res) =>{
    const {id} = req.params;

    //Validation
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(400).json({
            success: false,
            message: "Invalid category id"
        })
    }

    const category = await category_model.findById(id);
    if(!category || category.user.toString() !== req.user._id.toString())
    {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        })
    }

    return res.status(200).json({
        success: true,
        message: "Category fetched successfully",
        data: category
    })
})

//Delete Category by ID
export const deleteCategoryById = asyncHandler(async (req,res) =>{
    const {id} = req.params;

    //Validation
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        return res.status(400).json({
            success: false,
            message: "Invalid category id"
        })
    }

    const category = await category_model.findOneAndDelete({ _id: id, user: req.user._id });
    if(!category)
    {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        })
    }

    return res.status(200).json({
        success: true,
        message: "Category deleted successfully",
        data: category
    })
})
