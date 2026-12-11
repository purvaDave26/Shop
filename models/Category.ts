import mongoose, { InferSchemaType, Model, Schema } from "mongoose";

const categorySchema=new Schema({
    name:
    {
        type:String
    },
    description:{
        type:String
    },


})
export type CategoryDoc=InferSchemaType<typeof categorySchema>
export const Category:Model<CategoryDoc>=(mongoose.models.Category as Model<CategoryDoc>)
||mongoose.model<CategoryDoc>("Category",categorySchema)