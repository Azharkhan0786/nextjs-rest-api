import { NextResponse } from "next/server"
import connect from "@/lib/db"
import User from "@/lib/modals/user";
import {Types} from "mongoose";

const ObjectId=require("mongoose").Types.ObjectId;

export const GET = async () => {
    try {
        await connect();
        const users = await User.find();
        return new NextResponse(JSON.stringify(users), { status: 200 });
    }
    catch (error) {
        return new NextResponse("this is my first api"+error.message,{
            status:500,
        });

    }
}

export const POST=async(request:request)=> {
    try{
        await connect();
        const body=await request.json();
        const newUser=new User(body);
        await newUser.save();

        return new NextResponse(
            JSON.stringify(
                {message:"error in creating user",user:newUser }
                {status:201}
            )
        );
    }
    catch(error){
        const message =error instanceof Error ? error.message :"unknown error ";
        return NextResponse.json(
            {error:message},
            {status:500}
        )
    }
}

export const PATCH=async(request:Request)=>{
    try{
        const body=await request.json() ;
        const {userId,newUsername}=body;

        await connect();

        if(!userId || !newUsername){
            return new NextResponse(
                JSON.stringify({message:"userId and newUsername are required"}),
                {status:400}
            );
        }

        if(!Types.ObjectId.isValid(userId)){
            return new NextResponse(
                JSON.stringify({message:"Invalid userId"}),
                {status:400}
            );
        }

        const updatedUser=await User.findOneandUpdate(
            {_id:new ObjectId(userId)},
            {username:newUsername},
            {new:true}
        );

        if(!updatedUser){
            return new NextResponse(
                JSON.stringify({message:"user not found in the database"}),
                {status:404}
            );
        }

        return new NextResponse(
            JSON.stringify({message:"user updated successfully", user: updatedUser}),
            {status:200}
        );

        

    } catch(error){
        return new NextResponse("error in the updating user",{
            status:500
        })
    }
}

export const DELETE=async(request:Request)=>{
    try{
        const {searchParams}=new URL(request.url);
        const userId=searchParams.get("userId");
        await connect();

        if(!userId){
            return new NextResponse(
                JSON.stringify({message:"userId is required"}),
                {status:400}
            );
        }

        if(!Types.ObjectId.isValid(userId)){
            return new NextResponse(
                JSON.stringify({message:"Invalid userId"}),
                {status:400}
            );
        }

        const deletedUser=await User.findOneAndDelete({_id:new ObjectId(userId)});

        if(!deletedUser){
            return new NextResponse(
                JSON.stringify({message:"user not found in the database"}),
                {status:404}
            );
        }

        return new NextResponse(
            JSON.stringify({message:"user deleted successfully", user: deletedUser}),
            {status:200}
        );

    } catch(error){
        return new NextResponse("error in the deleting user",{
            status:500
        })
    }
}