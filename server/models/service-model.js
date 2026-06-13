import { Schema , model } from "mongoose";

// @1 ikkada services ni ivvali ante mundhi avi okachota store cheyyali ga alastore cheyyadaniki oka dbmodel create chestam..then controller lo logic rastam...then routing lo aa particulor service route lo logic trigger avutundhi akkada get method access avutundhi so it will get what ever it has in logic i mean controller ...

const serviceSchema = new Schema({
    service:{type:String,required:true},
    description:{type:String,required:true},
    price:{type:String,required:true},
    provider:{type:String,required:true},
})



export const Service = new model("Service",serviceSchema)