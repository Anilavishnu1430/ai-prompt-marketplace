//MongoDB Connection
import { connectionDB } from "@/lib/db";
//Data Model
import Prompt from "@/app/models/prompt";
import { NextRequest, NextResponse } from "next/server";

//GET ALL Prompts
export async function GET(request:NextRequest) {
    try{
        //Connect to MongoDB
        await connectionDB()
        //GET ALL PROMPTS FROM MONGODB
        const allPrompts = await Prompt.find()
    return NextResponse.json({
        message:"Successfully get all the prompts",allPrompts
    })
    }
    catch(err){
        return NextResponse.json({
        message:"Error while getting all the prompts",err
    })

    }
    
}

//POST ADD A Prompt
export async function POST(request:NextRequest) {
    try{
        //Connect to MongoDB
        await connectionDB()

        //define Request Body
        const body = await request.json()

        //ADD Prompt
        const addPrompts = await Prompt.create(body)

        return NextResponse.json({
            message:"Successfully add new prompt",prompt:addPrompts
        },{status:201})
    }
    catch(err){
        return NextResponse.json({
        message:"Error while adding a prompt",err
        },{status:500})

    }
    
}