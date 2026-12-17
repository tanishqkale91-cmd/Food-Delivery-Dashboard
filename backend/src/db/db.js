import { configDotenv } from "dotenv";
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)

        console.log(`MongoDB Connected on the Host:${connectionInstance.connection.host}`)
    } catch (error) {
        console.log("MongoDB Connection Erro",error)
    }
}

export default connectDB