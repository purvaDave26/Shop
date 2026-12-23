import { connectDB } from "@/lib/db";
import { Category } from "@/models/Category";
import { Product } from "@/models/Products";
import { Connection } from "mongoose";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest) {


    await connectDB()
    const products = await Product.find({}).populate({
        path: "categoryid",
        model: Category,
    });
     console.log("product api called....")
    return NextResponse.json({
        message: "get API called",
        data: products
    })
}

export async function POST(req: NextRequest) {

    await connectDB()
    console.log("product post api is called..")

    const body = await req.json()
    const savedProduct = await Product.create(body)
    console.log(body.name)
    return NextResponse.json({
        message: "post api callled.....",
        data: savedProduct
    })


}