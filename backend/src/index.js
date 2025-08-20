import express from "express"
import dotenv from "dotenv"
import cookieparser from "cookie-parser"
import cors from "cors"



import authRoutes from "./routes/auth.routes.js"
import messageRoutes from "./routes/message.routes.js"
import { connectDB } from "./lib/db.js"
import {app,server,io} from "./lib/socket.js"

const PORT = process.env.PORT || 3000
app.use(cookieparser())

dotenv.config()
app.use(express.json())
app.use(
    cors({
        origin: ["http://localhost:5173"],
        credentials: true
    })
)
//routes
app.use("/api/auth",authRoutes)
app.use("/api/message",messageRoutes)


server.listen(PORT, () => {
    console.log(`server is running to the port ${PORT}`)
    connectDB()

})