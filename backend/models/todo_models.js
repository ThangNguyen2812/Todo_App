import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
    {
        title:
        {
            type: String,
            require: [true, "Title is required"],
            trim : true,
        },
        description:
        {
            type : String,
            default: ""
        },
        status:
        {
            type: String,
            enum: ["pending", "completed", "in-progress"],
            default: "pending"
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: false 
        },
        user:
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User reference is required"]
        }
    },
    {timestamps: true} //createdAt, updatedAt
)

export default mongoose.model("Todo", todoSchema)