import mongoose from "mongoose";
import {ENV} from "./env.js";

export const databaseConnection = async() => {
    try {
        const connection = await mongoose.connect(ENV.DB_URL)
        console.log(`Database Successfully Connected👍✅: ${connection.connection.host}`);
    } catch (error) {
        console.error("Database Connection Error ❌❌");
        process.exit(1)
    }  
}