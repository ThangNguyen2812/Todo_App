import mongoose from "mongoose"

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            required: [true, "Category name is required"]
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User reference is required"]
        },
// Relation: many to one
        todo: 
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Todo"
        }
    },

)

export default mongoose.model("Category", categorySchema)