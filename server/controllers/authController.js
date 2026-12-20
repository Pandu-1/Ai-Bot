
// Register a new user and return an auth token 

import { User } from "../models/User.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const signup = async(req,res)=>{
    const {name , email , password} = req.body;

    if(await User.exists({email})){
        return res.status(409).json({error: "An account with this email already exists."})
    }
    const passwordHash = await bcrypt.hash(password,10);
    const user  = await User.create({name,email,passwordHash})
    const token  = jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:'7d'})
    res.cookie('token',token,{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: '/',
        maxAge: 7*24*60*60*1000,
    })
    res.json({
        user:{id:user._id,name:user.name,email:user.email,createdAt:user.createdAt},token
    })
}

// verify user credentials and return an auth token

export const login  =async(req,res)=>{

   
    const { email , password} = req.body;
     const user = await User.findOne({email})

    if(!user || !(await bcrypt.compare(password,user.passwordHash))){
        return res.status(401).json({error: "Invalid email or password."})
    }
   
    const token  = jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:'7d'})
    res.cookie('token',token,{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: '/',
        maxAge: 7*24*60*60*1000,
    })
    res.json({
        user:{id:user._id,name:user.name,email:user.email,createdAt:user.createdAt},token
    })
}

// clear auth cookies and logout the user 

export const logout =async (_req,res)=>{
    res.clearCookie('token',{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: '/',
    })
    res.json({ok:true})
}

// return the currently logged-in users profile 

export const me =async ()=>{
    const {_id:id,name,email,createdAt} = req.user;
    res.json({user:{id,name,email,createdAt}})
}