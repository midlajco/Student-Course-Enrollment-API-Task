const mongoose =require("mongoose");

const courseSchema =new mongoose.Schema({
    title:{
        type:String,
        required:[true,"Course title Required"],
        trim:true,
        minlength:3
    },

    description:{
        type:String,
        required:[true,"Description is required"],
        trim:true,
        minlength:3
    },

    instructor:{
        type:String,
        required:[true,"Instructor name"],
        trim :true
    },
    duration:{
        type:Number,
        required:[true,"Duration is required"],
        min:[1,"Duration atleast 1"]
    },
    tags:{
        type:[String],
        default:[]
    }

},
{
    timestamps:true
}
)

const Course =mongoose.model("Course",courseSchema);
module.exports =Course