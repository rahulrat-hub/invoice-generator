import dotenv from 'dotenv'
dotenv.config() 

import express from 'express'
import connectDB from './config/database.js'

let app = express()

app.use(express.json())
connectDB()



app.listen(8000, ()=>console.log("server running"))