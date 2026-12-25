import { connectDB } from "@/lib/db"
import { User } from "@/models/User"
import bcrypt from "bcryptjs"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req:NextRequest) {

    await connectDB()
    console.log("category post api is called..")

    const body =await req.json()
    // const password=body.password;
    const { email, password } = body;
    const foundUser=await User.findOne({email})
    const isMatch = await bcrypt.compare(password, foundUser.password);
    

    if (!isMatch) {
    return NextResponse.json({
        message:"invalid password"    
    }); 
    }
   
    console.log(body.name)
    return NextResponse.json({
        message:"userfound.",
        
    })

    
}