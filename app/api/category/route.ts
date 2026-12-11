import { connectDB } from "@/lib/db";
import { Category } from "@/models/Category";

import { Connection } from "mongoose";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req:NextRequest) {

    
    await connectDB()
    const category=await Category.find({})
    console.log("category api called....")
    return NextResponse.json({
        message:"get category API called",
        data:category
    })
}

export async function POST(req:NextRequest) {

    await connectDB()
    console.log("category post api is called..")

    const body =await req.json()
    const savedCategory=await Category.create(body)
    console.log(body.name)
    return NextResponse.json({
        message:"post api callled.....",
        data:savedCategory
    })

    
}