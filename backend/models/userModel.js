import mongoose from "mongoose";
const userModel=new mongoose.Schema({
    FullName:{
        type:String,
        require:true

    },
    username:{
        type:String,
        require:true,
        unique:true

    },
    password:{
        type:String,
        require:true


    },
    profilePhoto:{
        type:String,
        default:""
    },
    gender:{
        type:String,
        enum:["male","famale"],
        // require:true

    },
    isOnline: {
        type: Boolean,
        default: false
    }

},{timestamps:true});

export const User=mongoose.model("User",userModel);