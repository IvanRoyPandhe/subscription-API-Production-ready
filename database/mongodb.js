import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "../config/env.js";

if(!DB_URI){
    throw new Error("Please define the MONGODB_URI environmnet variable inside .env.local");
}

const connectToDatabase = async () =>{
    try {
        await mongoose.connect(DB_URI)
        console.log(`Conected to database in ${NODE_ENV} mode`);
           
    } catch (error) {
        console.error('error conecting to database:', error);

        process.exit(1)
    }
}

export default connectToDatabase;