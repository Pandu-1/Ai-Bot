import mongoose from "mongoose";
import dns from "dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

export const connectDB = async()=>{
    const mongodbUri = process.env.MONGO_URI;
    if(!mongodbUri){
        console.error("MONGO_URI is not defined in environment variables");
        process.exit(1)
    }
    try {
        mongoose.connection.on('connected',()=>{
            console.log("MongoDB connected successfully");
            
        })
        await mongoose.connect(mongodbUri)
    } catch (error) {
        console.error("failed to connect to MongoDB:",error?.message || error);
        process.exit(1)
    }
}