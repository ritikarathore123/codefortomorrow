import jwt from 'jsonwebtoken'

import dotenv from 'dotenv'

dotenv.config();

export const authUser =(re,res,next)=>{
    try {
     let token = req.cookies.token;
     
     if (!token)
        return res.status(401).json({message: "unauthorized"})
    const decoded = jwt.verify(token,process.env.SECRET_KEY );

    req.user =decoded;
    next();

    } catch (error) {
         return res.status(500).json({message: "error"})
    }
}