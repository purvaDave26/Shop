import mongoose, { InferSchemaType, Model, Schema } from "mongoose";
import { Category } from "./Category";

const productSchema=new Schema({
    
    title:{
        type:String
    },
    price:{
        type:Number
    },
    stock:{
        type:Number
    },
    categoryid:{
        type:mongoose.Schema.ObjectId,
        ref:"Category",
    },

})

export type ProductDoc=InferSchemaType<typeof productSchema>
export const Product:Model<ProductDoc>=(mongoose.models.Product as Model<ProductDoc>)
||mongoose.model<ProductDoc>("Product",productSchema)