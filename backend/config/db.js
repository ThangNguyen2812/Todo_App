import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            dbName: "mini_app" // Enforce database name
        })
        console.log('Connected to MongoDB');
    }
    catch (e) {
        console.log("Error in DB connection")
        console.error(e.message)
        process.exit(1)
    }
}

export default connectDB
