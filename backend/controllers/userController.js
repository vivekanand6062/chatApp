import { User } from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register=async(req,res)=>{

    try{
        const {FullName,username,password,confirmPassword,gender}=req.body;

        if(!FullName||!username|| !password|| !confirmPassword){
            return res.status(400).json({message:"All fields are required"});

        }

        if(password!=confirmPassword){
             return res.status(400).json({mesaage:" Wrong password "});

        }

        const user=await User.findOne({username});
        if(user){
            return res.status(400).json({message:"Username Already Exist, try different"});
        }

        const hashPassword=await bcrypt.hash(password,10);
        // const maleProfilePhoto=`https://avatar.iran.liara.run/public/boy?username=${username}`;
        // const femaleProfilePhoto=`https://avatar.iran.liara.run/public/girl?username=${username}`;
        const profilePhoto = `https://api.dicebear.com/7.x/avataaars/svg?seed=${username + Date.now()}`;

        await User.create({
            FullName,
            username,
            password:hashPassword,
            profilePhoto,
            gender
        });

        return res.status(200).json({
            message:"Account Created sucessfullt",
            success:true

        })
    }catch(error){
        console.log(error);

    }
}

export const login =async(req,res)=>{
    try{
        const {username,password}=req.body;

        if(!username|| !password){
            return res.status(400).json({message:"All fields are required"});

        }
        const user=await User.findOne({username});

        if(!user){
            return  res.status(400).json({
                message:"Username not found or password",
                success:false
            })
        };

        const ispasswordMatch= await bcrypt.compare(password,user.password);

        if(!ispasswordMatch){

            return  res.status(400).json({
                message:"Incorrect Username or password",
                success:false
            })

        };

        const tokenData={
            userId:user._id,

        };
        const token=await jwt.sign(tokenData,process.env.JWT_SECRET_KEY,{expiresIn:'1d'});
        return res.status(200).cookie("token",token,{maxAge:1*24*60*60*1000,httpOnly:true, sameSite:'strict'}).json({
            _id:user._id,
            username:user.username,
            FullName:user.FullName,
            profilePhoto:user.profilePhoto
        });




    }catch(error){
        console.log(error);

    }
}


export const logout=(req,res)=>{
    try{
        return res.status(200).cookie("token","",{maxAge:0}).json({
            message:"logged out sucessfully"
        })

    }
    catch(err){
        console.log(err);
    }

}


export const getOtherUser=async (req,res)=>{
    try{
        const loggedInUserId=req.id;
        const otherUser=await User.find({_id:{$ne:loggedInUserId}}).select("-password");
        return res.status(200).json(otherUser);

    }catch(err){
        console.log(err)
    }
} 

export const checkAuth = async (req, res) => {
    try {
        const user = await User.findById(req.id).select("-password");
        if (!user) return res.status(404).json({ message: "User not found" });
        return res.status(200).json(user);
    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Server error" });
    }
};
