import mongoose, { InferSchemaType, Model, Schema } from "mongoose";

const userSchema=new Schema({
    firstName:{
        type:String
    },
    lastName:{
        type:String
    },
    password:{
        type:String,
        required:true
    },
    email:{
        type:String
    },
    age:{
        type:Number
    },
    status:{
        type:Boolean
    }
})

export type UserDoc=InferSchemaType<typeof userSchema>
export const User:Model<UserDoc>=(mongoose.models.User as Model<UserDoc>)
||mongoose.model<UserDoc>("User",userSchema)