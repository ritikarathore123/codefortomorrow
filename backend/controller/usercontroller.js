
import User from "../models/user.js"
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

export const register= async (req,res)=>{
try{
    const {name,Lname,email,password} = req.body

    const  salt =await bcrypt.genSalt(10);
    const hashedPassword =await bcrypt.hash(password,salt)
    const user = await User.create({
        name,Lname,email,password : hashedPassword,
    })
     res.status(200).json(user)
}
catch(error){
  res.status(500).send("error")
}
}
export const login= async (req,res)=>{
try{
    const {email,password} = req.body

    if(!email) return   res.status(400).json({message:"Email required"})
    const user = await User.findOne({email:email})

    if(!user)
        return   res.status(400).json({message:"user not found"})
    if(!user.password)
        return   res.status(400).json({message:"password not found"})

    const isMatch = await bcrypt.compare(password,user.password)
    if(!isMatch) 
      return   res.status(400).json({message:" invalid password "})
    const token = jwt.sign({id:user.id,name: user.name},process.env.SECRET_KEY)
    res.cookie("token", token)

     res.status(200).json({message:"login Succesfull"})
}
catch(error){
  res.status(500).send("error")
}
}
export const getuser= async (req,res)=>{
 try{
    const user = await User.find()
     res.status(200).json(user)
}
catch(error){
  res.status(500).send("error")
}
}
export const getuserbyid= async (req,res)=>{
 try{
    const user = await User.findById(req.params.id).select("-password")
     res.status(200).json(user)
}
catch(error){
  res.status(500).send("error")
}
}


export const forget= async (req,res)=>{
try{
    const {email} = req.body

 
    const user = await User.findOne({email:email})

    if(!user)
        return   res.status(400).json({message:"user not found"})
   res.json({message:" User exist , you can reset password "})
  
}
catch(error){
  res.status(500).send("error")
}
}

export const reset= async (req,res)=>{
try{
    const {email,password} = req.body

    const user = await User.findOne({email})
  if(!user)
        return   res.status(400).json({message:"user not found"})

    const  hashed =await bcrypt.hash(password,10);
     user.password=hashed
    await user.save()
   
    
     res.status(200).json({message:"password reset succesfull"})
}
catch(error){
  res.status(500).send("error")
}
}