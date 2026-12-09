import { NextRequest, NextResponse } from "next/server";


export async function GET(req:NextRequest) {
    console.log("product api called....")
    return NextResponse.json({
        message:"get API called"
    })
}

export async function POST(req:NextRequest) {
    console.log("product post api is called..")

    const body =await req.json()
    console.log(body.name)
    return NextResponse.json({
        message:"post api callled....."
    })

    
}