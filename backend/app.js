import express from 'express'
import cors  from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser'
import router from './router/userRoute.js'
import user  from './models/user.js'



dotenv.config()

const app = express()

app.use(express.json())
app.use(cookieParser())

mongoose.connect(process.env.URL).then(()=>{
    console.log("connected")
}).catch(()=>{
    console.log("error")
})

app.use('/',router)
app.listen(process.env.PORT,()=>{
    console.log("server started")
})