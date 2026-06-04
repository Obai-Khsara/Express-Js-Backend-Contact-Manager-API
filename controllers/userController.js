const asyncHandler = require("express-async-handler")
const User = require("../models/userModel.js")
const bcrypt = require("bcryptjs")
const JWT = require("jsonwebtoken")


const registerUser = asyncHandler(async(req,res)=>{
    const {name , email , password} = req.body
    if(!name || !email || !password){
        res.status(400)
        throw new Error("All Fields Required")
    }
    const userAvailable = await User.findOne({email})
    if(userAvailable){
        res.status(400)
        throw new Error("Email Already Registered")
    }
    const hashedPassword = await bcrypt.hash(password , 10)
    const user = await User.create({
        name,
        email,
        password: hashedPassword
    })
    if(user){
        res.status(201).json({_id: user.id,email: user.email})
    }else{
        res.status(400)
        throw new Error("Invalid User Data")
    }
})

const loginUser = asyncHandler(async(req,res)=>{
    const {email , password} = req.body
    if(!email || !password){
        res.status(400)
        throw new Error("All Fields Required")
    }
    const user = await User.findOne({email})
    if(user && (await bcrypt.compare(password , user.password))){
        const accessToken = JWT.sign({
            user:{
                name: user.name,
                email: user.email,
                id: user.id
            }
        },process.env.ACCESS_TOKEN_SECRET,{expiresIn: "1d"})
        res.status(200).json({accessToken})
    }else{
        res.status(401)
        throw new Error("Invalid Credentials")
    }
})

const currentUser = asyncHandler(async(req,res)=>{
    res.json(req.user)
})


module.exports = {
    registerUser,
    loginUser,
    currentUser
}