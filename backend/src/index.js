import {configDotenv} from "dotenv"
configDotenv()
import mongoose from "mongoose"
import connectDB from "./db/db.js"
import app from "./app.js"

connectDB().then(() => {

app.listen(process.env.PORT || 3000,() => {
    console.log(`Server is Listening on Port:${process.env.PORT}`)
})

}).catch((err) => {
console.log("Mongo Connection Error",err)
})
