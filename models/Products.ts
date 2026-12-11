import mongoose, { InferSchemaType, Model, Schema } from "mongoose";
import { title } from "process";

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
||mongoose.model<ProductDoc>("product",productSchema)