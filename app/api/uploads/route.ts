import { connectDB } from "@/lib/db"
import { User } from "@/models/User"
// import User from "@/models/User" // adjust to your path
import { mkdir, writeFile } from "fs/promises"
import { NextRequest, NextResponse } from "next/server"
import path from "path"

export async function POST(req:NextRequest){

    const formData =await req.formData()
    const file = formData.get("file")
    
    const ext = file.type.split("/")[1]
    const filename = `${crypto.randomUUID()}.${ext}`

    const dir  = path.join(process.cwd(),"public","uploads")
    await mkdir(dir,{recursive: true})
    await writeFile(path.join(dir,filename),Buffer.from(await file.arrayBuffer()))
    
    return NextResponse.json({
        message:"file upload",
    },{status:201})

}