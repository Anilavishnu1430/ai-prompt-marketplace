//MongoDB Connection
import { connectionDB } from "@/lib/db";
//Data Model
import Prompt from "@/app/models/prompt";
import { NextRequest, NextResponse } from "next/server";

//GET A Prompts
export async function GET(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
    try{
        //Connect to MongoDB
        await connectionDB()

        //get an idfrom url
        const {id} = await params
        console.log(id);
        

        //GET A PROMPTS FROM MONGODB
        const getAPrompt = await Prompt.findById(id)
        console.log(getAPrompt);
    return NextResponse.json({
        message:"Successfully get a prompt",getAPrompt
    })
    }
    catch(err){
        return NextResponse.json({
        message:"Error while getting a prompt",err
    })
    }
}

//Update A Prompt
export async function PUT(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
    try{
        //Connect to MongoDB
        await connectionDB()

        //get an idfrom url
        const {id} = await params
        console.log(id);

        //define Request Body
        const body = await request.json()
        

        //Update PROMPT FROM MONGODB
        const putPrompt = await Prompt.findByIdAndUpdate(id,body,{new:true})
        console.log(putPrompt);

        return NextResponse.json({
            message:"Successfully updated a prompt",prompt:putPrompt
        })
    }
    catch(err){
        return NextResponse.json({
        message:"Error while updating prompt",err
    })

    }
    
}

//Delete A Prompts
export async function DELETE(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
    try{
        //Connect to MongoDB
        await connectionDB()

        //get an id from url
        const {id} = await params
        console.log(id);
        

        //Delete A PROMPT FROM MONGODB
        const deletePrompt = await Prompt.findByIdAndDelete(id)
        console.log(deletePrompt);

        return NextResponse.json({
            message:"Successfully delete a prompt",prompt:deletePrompt
        })
    }
    catch(err){
        return NextResponse.json({
        message:"Error while deleting prompt",err
    })
    }
}