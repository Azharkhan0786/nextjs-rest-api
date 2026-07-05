import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI=process.env.MONGODB_URI as string;

if(!MONGODB_URI){
    console.log("MONGOODB_URI is not defined in the .env ");
}

const connect=async()=>{
    const connectionState=mongoose.connection.readyState;

    if(connectionState==1){
        console.log("Already connected");
        return ;
    }

    if(connectionState==2){
        console.log("Connection...");
        return ;
    }

    try{
        mongoose.connect(MONGODB_URI);
        console.log("mongodb connected successfully");
    } catch(error){
        console.error("mongodb connection failed");
        process.exit(1);
    }
}

export default connect;