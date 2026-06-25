import mongoose from "mongoose";
import bcryptjs from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        userName:
        {
            type: String,
            required: [true, "User name is required"],
            trim: true,
            unique: true
        },
        password:
        {
            type: String,
            required: [true, "Password is required"],
            trim: true,
            minlength: 6
        },
        email:
        {
            type: String,
            required: [true, "Email is required"],
            trim: true,
            unique: true
        }
    },
    {timestamps: true}
);

//Hash password before saving
userSchema.pre("save", async function (){
    if(!this.isModified("password"))
    {
        return;
    }
    this.password = await bcryptjs.hash(this.password, 10);
})

//Method to compare password
userSchema.methods.comparePassword = async function (password) {
    return await bcryptjs.compare(password, this.password);
}

export default mongoose.model("User", userSchema);