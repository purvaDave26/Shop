import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req=NextRequest) {
    
    await connectDB()
     const users = await User.find({})
       
        return NextResponse.json({
            message: "get API called",
            data: users
        })
}

// export async function POST(req:NextRequest){

//     const body = await req.json()
//     await connectDB()
//     const savedUser = await User.create(body)
//     return NextResponse.json({
//         message:"user saved",
//         data:savedUser
//     },{status:201})

// }

export async function POST(req:NextRequest) {
    
    // const body = await req.json()
    await connectDB()

        //  const body = await req.json()
       const { firstName, lastName, email, password ,age,status} = await req.json()
        const hashpassword= await bcrypt.hash(password,10)
         const savedUser = await User.create({firstName,lastName,email,password:hashpassword,age,status})
        
        return NextResponse.json({
            message: "user api callled.....",
            data: savedUser
        })
    
    
}